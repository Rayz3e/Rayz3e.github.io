/*
  Vidéos du portfolio : mélange de formats longs et de Shorts.
  Utilisé par la page d'accueil (2 longs + 2 Shorts tirés au hasard à chaque visite)
  et par videos.html (toutes les vidéos).
*/
(function () {
  'use strict';
  var C = window.RAYZEE || {};

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var all = (C.videos || []).filter(function (v) { return v && v.src; });
  var LONGS = all.filter(function (v) { return v.format !== 'short'; });
  var SHORTS = all.filter(function (v) { return v.format === 'short'; });

  var cards = [];
  function stopOthers(current) {
    cards.forEach(function (v) { if (v !== current && !v.paused) v.pause(); });
  }

  function card(v) {
    var isShort = v.format === 'short';
    var label = isShort ? 'Short' : 'Format long';
    var box = document.createElement('div');
    box.className = 'vid ' + (isShort ? 'vid-short' : 'vid-long');
    box.innerHTML =
      '<video preload="none" playsinline src="' + esc(v.src) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + '></video>' +
      '<span class="vid-shade"></span>' +
      '<span class="vid-tag">' + label + '</span>' +
      '<button class="vid-hit" type="button" aria-label="Lire ce montage (' + label.toLowerCase() + ')"></button>' +
      '<span class="play-btn"><svg aria-hidden="true"><use href="#i-play"></use></svg></span>';
    var video = box.querySelector('video');
    cards.push(video);
    box.querySelector('.vid-hit').addEventListener('click', function () {
      box.classList.add('is-live');
      ['.vid-hit', '.play-btn', '.vid-shade', '.vid-tag'].forEach(function (s) { var n = box.querySelector(s); if (n) n.remove(); });
      video.controls = true;
      stopOthers(video);
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
      video.focus();
    });
    video.addEventListener('play', function () { stopOthers(video); });
    return box;
  }

  /* Accueil : un écran de lecture + une timeline de 4 clips
     (2 longs + 2 Shorts différents à chaque visite). */
  function studio(box, picks) {
    box.innerHTML =
      '<div class="stage">' +
        '<div class="stage-bg" aria-hidden="true"></div>' +
        '<video class="stage-video" playsinline preload="metadata"></video>' +
        '<button class="stage-cover" type="button"><span class="stage-play"><svg aria-hidden="true"><use href="#i-play"></use></svg></span></button>' +
        '<span class="stage-tag"></span>' +
      '</div>' +
      '<div class="timeline">' +
        '<span class="tl-ruler" aria-hidden="true"></span>' +
        '<div class="tl-clips"></div>' +
        '<span class="playhead" aria-hidden="true"></span>' +
      '</div>';
    var stage = box.querySelector('.stage'), bg = box.querySelector('.stage-bg'), video = box.querySelector('.stage-video');
    var cover = box.querySelector('.stage-cover'), tag = box.querySelector('.stage-tag');
    var clipsBox = box.querySelector('.tl-clips'), head = box.querySelector('.playhead');
    var cur = 0;

    var clips = picks.map(function (v, i) {
      var isShort = v.format === 'short';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'clip ' + (isShort ? 'clip-short' : 'clip-long');
      b.setAttribute('aria-label', 'Montage ' + (i + 1) + ' sur ' + picks.length + ', ' + (isShort ? 'Short' : 'format long') + (v.duration ? ', ' + v.duration : ''));
      b.innerHTML = (v.poster ? '<img src="' + esc(v.poster) + '" alt="">' : '') +
        '<span class="clip-tag">' + (isShort ? 'Short' : 'Long') + '</span>' +
        (v.duration ? '<span class="clip-time">' + esc(v.duration) + '</span>' : '');
      b.addEventListener('click', function () { load(i, true); });
      clipsBox.appendChild(b);
      return b;
    });

    function placeHead() {
      var c = clips[cur];
      var p = video.duration ? Math.min(1, video.currentTime / video.duration) : 0;
      var vertical = getComputedStyle(clipsBox).flexDirection === 'column';
      head.style.transform = vertical
        ? 'translateY(' + (c.offsetTop + c.offsetHeight * p) + 'px)'
        : 'translateX(' + (c.offsetLeft + c.offsetWidth * p) + 'px)';
    }
    function load(i, play) {
      cur = i;
      var v = picks[i], isShort = v.format === 'short';
      stage.classList.toggle('is-short', isShort);
      stage.classList.remove('is-live');
      video.controls = false;
      video.src = v.src;
      if (v.poster) video.poster = v.poster; else video.removeAttribute('poster');
      bg.style.backgroundImage = v.poster ? 'url("' + v.poster + '")' : '';
      tag.textContent = (isShort ? 'Short' : 'Format long') + (v.duration ? ' · ' + v.duration : '');
      cover.setAttribute('aria-label', 'Lire ce montage (' + (isShort ? 'Short' : 'format long') + ')');
      clips.forEach(function (c, k) { c.classList.toggle('is-on', k === i); c.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      placeHead();
      if (play) start();
    }
    function start() {
      stage.classList.add('is-live');
      video.controls = true;
      stopOthers(video);
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    cover.addEventListener('click', start);
    video.addEventListener('timeupdate', placeHead);
    video.addEventListener('loadedmetadata', placeHead);
    video.addEventListener('play', function () { stopOthers(video); });
    video.addEventListener('ended', function () { load((cur + 1) % picks.length, true); });
    window.addEventListener('resize', placeHead);
    cards.push(video);
    load(0, false);
  }

  var home = document.getElementById('works-home');
  if (home) {
    var l = shuffle(LONGS).slice(0, 2), s = shuffle(SHORTS).slice(0, 2), picks = [];
    for (var i = 0; i < 2; i++) { if (l[i]) picks.push(l[i]); if (s[i]) picks.push(s[i]); }
    if (picks.length) studio(home, picks);
  }

  /* Page « Tous mes montages » : un seul mur, longs et Shorts mélangés.
     Chaque vidéo va dans la colonne la plus courte (effet « masonry »). */
  var page = document.getElementById('works-all');
  if (page) {
    var L = shuffle(LONGS), S = shuffle(SHORTS), list = [];
    var total = L.length + S.length;
    // Répartit les Shorts régulièrement au milieu des longs formats.
    var slots = S.map(function (_, i) { return Math.floor((i + 0.5) * total / S.length); });
    for (var k = 0; k < total; k++) list.push(slots.indexOf(k) !== -1 ? S.shift() : (L.shift() || S.shift()));
    var items = list.map(card);
    var count = document.getElementById('works-count');
    if (count) count.textContent = total + ' montage' + (total > 1 ? 's' : '');
    var cols = 0;
    function layout() {
      var n = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 600 ? 2 : 1;
      if (n === cols) return;
      cols = n;
      page.innerHTML = '';
      var colEls = [], heights = [];
      for (var c = 0; c < n; c++) {
        var col = document.createElement('div');
        col.className = 'wall-col';
        page.appendChild(col);
        colEls.push(col); heights.push(0);
      }
      if (n === 1) { items.forEach(function (box) { colEls[0].appendChild(box); }); return; }
      // 1) Shorts répartis à tour de rôle dans les colonnes ; 2) longs dans la colonne la plus courte.
      var groups = colEls.map(function () { return { shorts: [], longs: [] }; });
      var si = 0;
      items.forEach(function (box, i) {
        if (list[i].format === 'short') { var j = si++ % n; groups[j].shorts.push(box); heights[j] += 16 / 9 + 0.08; }
      });
      items.forEach(function (box, i) {
        if (list[i].format === 'short') return;
        var j = heights.indexOf(Math.min.apply(null, heights));
        groups[j].longs.push(box); heights[j] += 9 / 16 + 0.08;
      });
      // 3) Dans chaque colonne, le Short est placé à une hauteur différente pour un rendu décalé.
      groups.forEach(function (g, j) {
        var seq = g.longs.slice();
        g.shorts.forEach(function (s, k) { seq.splice(Math.min(seq.length, (j + k * 2) % (seq.length + 1)), 0, s); });
        seq.forEach(function (box) { colEls[j].appendChild(box); });
      });
    }
    layout();
    window.addEventListener('resize', layout);
  }
})();
