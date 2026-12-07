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

  /* Bloc « mosaïque » : un Short | deux longs empilés | un Short */
  function mosaic(l1, l2, s1, s2) {
    var m = document.createElement('div');
    m.className = 'mosaic';
    var col = document.createElement('div');
    col.className = 'mosaic-longs';
    col.appendChild(card(l1));
    col.appendChild(card(l2));
    m.appendChild(card(s1));
    m.appendChild(col);
    m.appendChild(card(s2));
    return m;
  }

  function render(box, longs, shorts) {
    box.innerHTML = '';
    longs = longs.slice(); shorts = shorts.slice();
    while (longs.length >= 2 && shorts.length >= 2) {
      box.appendChild(mosaic(longs.shift(), longs.shift(), shorts.shift(), shorts.shift()));
    }
    if (longs.length) {
      var gl = document.createElement('div'); gl.className = 'grid-longs';
      longs.forEach(function (v) { gl.appendChild(card(v)); });
      box.appendChild(gl);
    }
    if (shorts.length) {
      var gs = document.createElement('div'); gs.className = 'grid-shorts';
      shorts.forEach(function (v) { gs.appendChild(card(v)); });
      box.appendChild(gs);
    }
  }

  /* Accueil : 2 longs + 2 Shorts différents à chaque visite */
  var home = document.getElementById('works-home');
  if (home) render(home, shuffle(LONGS).slice(0, 2), shuffle(SHORTS).slice(0, 2));

  /* Page « Tous mes montages » */
  var page = document.getElementById('works-all');
  if (page) {
    var L = shuffle(LONGS), S = shuffle(SHORTS);
    var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var count = document.getElementById('works-count');
    function apply(f) {
      cards.forEach(function (v) { v.pause(); });
      cards = [];
      if (f === 'long') render(page, L, []);
      else if (f === 'short') render(page, [], S);
      else render(page, L, S);
      var n = f === 'long' ? L.length : f === 'short' ? S.length : L.length + S.length;
      if (count) count.textContent = n + ' montage' + (n > 1 ? 's' : '');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f ? 'true' : 'false'); });
    }
    filters.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.filter); }); });
    apply('all');
  }
})();
