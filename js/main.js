(function () {
  'use strict';
  var C = window.RAYZEE || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === false || attrs[k] == null) return;
      if (k === 'class') n.className = attrs[k]; else n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"></use></svg>'; }
  function cleanId(id) { return String(id || '').trim().replace(/[^A-Za-z0-9_-]/g, ''); }

  /* ---------- Menu mobile ---------- */
  var burger = $('.burger'), menu = $('#menu-mobile');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.hidden = !open;
  }
  burger.addEventListener('click', function () { setMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });

  /* ---------- Bandeau clients ---------- */
  var track = $('#band-track');
  var clients = (C.clients || []).filter(Boolean);
  [0, 1].forEach(function (copy) {
    clients.forEach(function (name) {
      var item = el('span', { class: 'band-item', 'aria-hidden': copy ? 'true' : false },
        '<span class="band-name">' + esc(name) + '</span><span class="band-sep" aria-hidden="true">✦</span>');
      track.appendChild(item);
    });
  });

  /* ---------- Services (chapitres qui défilent) ---------- */
  var SVC = [
    { n: '01', t: 'Montage long format', time: '0:00', d: 'Tes vidéos YouTube montées pour garder l’audience du début à la fin.', inc: ['Cuts, rythme et zooms', 'Memes, habillage et B-roll', 'Transitions, sous-titres et hook impactant'] },
    { n: '02', t: 'Shorts, TikTok & Reels', time: '2:14', d: 'Des formats verticaux qui accrochent dès la première seconde.', inc: ['Hook dans la première seconde', 'Sous-titres dynamiques', 'Format 9:16 optimisé'] },
    { n: '03', t: 'Dérushage', time: '4:37', d: 'Tes heures de rushs triées pour ne garder que le meilleur.', inc: ['Tri des meilleurs moments', 'Rushs classés et nommés', 'Du temps gagné pour toi'] },
    { n: '04', t: 'Sound design', time: '6:05', d: 'Je mets le son au service de l’image pour que ta vidéo s’écoute autant qu’elle se regarde.', inc: ['Bruitages et effets sonores', 'Musiques et ambiances', 'Équilibrage du son'] }
  ];
  var DUR = 2500;
  var svcPanels = $('#svc-panels'), svcChaps = $('#svc-chapters'), svcBox = $('.svc-box');
  var cur = 0, timer = null, inView = false, hovering = false;
  svcBox.style.setProperty('--svc-dur', DUR + 'ms');

  SVC.forEach(function (s, i) {
    var p = el('div', { class: 'svc-panel', id: 'svc-panel-' + i, role: 'tabpanel', 'aria-labelledby': 'svc-chap-' + i });
    p.innerHTML = '<div class="svc-main"><span class="svc-num" aria-hidden="true">' + s.n + '</span><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p></div>' +
      '<ul class="svc-list">' + s.inc.map(function (x) { return '<li>' + icon('i-check') + esc(x) + '</li>'; }).join('') + '</ul>';
    svcPanels.appendChild(p);
    var b = el('button', { class: 'chap', id: 'svc-chap-' + i, type: 'button', role: 'tab', 'aria-controls': 'svc-panel-' + i });
    b.innerHTML = '<span class="chap-track"><span class="chap-fill"></span></span><span>' + s.time + ' · <span class="chap-name">' + esc(s.t) + '</span></span>';
    b.addEventListener('click', function () { show(i); schedule(); });
    svcChaps.appendChild(b);
  });
  var svcPanelEls = $$('.svc-panel', svcPanels), chapEls = $$('.chap', svcChaps);

  function show(i) {
    cur = i;
    svcPanelEls.forEach(function (p, k) { p.classList.toggle('is-on', k === i); p.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    chapEls.forEach(function (c, k) {
      c.classList.remove('is-on');
      c.classList.toggle('is-done', k < i);
      c.setAttribute('aria-selected', k === i ? 'true' : 'false');
      c.tabIndex = k === i ? 0 : -1;
    });
    var on = chapEls[i];
    void on.offsetWidth;
    on.classList.add('is-on');
  }
  function schedule() {
    clearInterval(timer); timer = null;
    if (reduceMotion || !inView || hovering || document.hidden) return;
    timer = setInterval(function () { show((cur + 1) % SVC.length); }, DUR);
  }
  svcChaps.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    var n = (cur + (e.key === 'ArrowRight' ? 1 : SVC.length - 1)) % SVC.length;
    show(n); chapEls[n].focus(); schedule();
  });
  svcBox.addEventListener('mouseenter', function () { hovering = true; schedule(); });
  svcBox.addEventListener('mouseleave', function () { hovering = false; show(cur); schedule(); });
  svcBox.addEventListener('focusin', function () { hovering = true; schedule(); });
  svcBox.addEventListener('focusout', function (e) { if (!svcBox.contains(e.relatedTarget)) { hovering = false; schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var v = entries[0].isIntersecting;
      if (v && !inView) { inView = true; show(cur); schedule(); }
      else if (!v) { inView = false; schedule(); }
    }, { threshold: 0.35 }).observe(svcBox);
  } else { inView = true; }
  show(0); schedule();

  /* ---------- Avis ---------- */
  var testis = (C.testimonials || []).filter(function (t) { return t.image || t.text; });
  if (testis.length) {
    $('#avis').hidden = false;
    var grid = $('#testi-grid');
    testis.forEach(function (t) {
      var card = el('figure', { class: 'testi' });
      var body = t.image
        ? '<img src="' + esc(t.image) + '" alt="Message Discord de ' + esc(t.creator) + '" loading="lazy">'
        : '<div class="testi-msg"><span class="testi-ava" aria-hidden="true">' + esc((t.creator || '?').charAt(0).toUpperCase()) + '</span><div class="testi-body"><strong>' + esc(t.creator) + '</strong><span>' + esc(t.text) + '</span></div></div>';
      card.innerHTML = body + '<figcaption class="testi-name">' + esc(t.creator) + '</figcaption>';
      card.style.margin = '0';
      grid.appendChild(card);
    });
  } else {
    $$('[data-avis-link]').forEach(function (a) { a.hidden = true; });
  }

  /* ---------- Copier dans le presse-papiers ---------- */
  function copy(text, btn, label) {
    function done() { btn.textContent = 'Copié !'; setTimeout(function () { btn.textContent = label; }, 1800); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = el('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = text; }
      document.body.removeChild(ta);
    }
  }

  /* ---------- Contact ---------- */
  if (C.discordPseudo) {
    $('#discord-pseudo').textContent = C.discordPseudo;
    var dBtn = $('#discord-btn');
    var uid = cleanId(C.discordUserId);
    if (uid) { dBtn.href = 'https://discord.com/users/' + uid; dBtn.textContent = 'Ajouter'; }
    else {
      dBtn.removeAttribute('target'); dBtn.removeAttribute('rel'); dBtn.setAttribute('role', 'button');
      dBtn.textContent = 'Copier';
      dBtn.setAttribute('aria-label', 'Copier mon pseudo Discord');
      dBtn.addEventListener('click', function (e) { e.preventDefault(); copy(C.discordPseudo, dBtn, 'Copier'); });
    }
  } else { $('#discord-card').hidden = true; }

  if (C.email) {
    $('#mail-text').textContent = C.email;
    var mBtn = $('#mail-btn');
    mBtn.setAttribute('aria-label', 'Copier mon adresse e-mail');
    mBtn.addEventListener('click', function () { copy(C.email, mBtn, 'Copier'); });
  } else { $('#mail-card').hidden = true; }

  /* ---------- Formulaire ---------- */
  var form = $('#contact-form'), status = $('#form-status');
  function setStatus(msg, type) { status.textContent = msg; status.className = 'form-status' + (type ? ' ' + type : ''); }
  $$('input, textarea', form).forEach(function (f) { f.addEventListener('input', function () { f.removeAttribute('aria-invalid'); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var F = form.elements;
    var name = F.name.value.trim(), email = F.email.value.trim(), message = F.message.value.trim();
    var invalid = [];
    if (!name) invalid.push(F.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalid.push(F.email);
    if (!message) invalid.push(F.message);
    invalid.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
    if (invalid.length) { setStatus('Remplis ton pseudo, un e-mail valide et ton projet.', 'err'); invalid[0].focus(); return; }
    if (F.botcheck.checked) return;
    var endpoint = String(C.formEndpoint || '').trim();
    if (!endpoint && !C.web3formsKey) { setStatus('Le formulaire n’est pas encore activé. Contacte-moi par e-mail ou sur Discord en attendant.', 'err'); return; }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; setStatus('Envoi en cours…');
    var fields = { name: name, email: email, type_de_projet: F.type_de_projet.value, message: message };
    var request = endpoint
      // Google Apps Script : envoi « simple » (sans pré-vérification CORS), réponse JSON lisible.
      ? fetch(endpoint, { method: 'POST', body: new URLSearchParams(fields) })
      : fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.assign({
            access_key: C.web3formsKey,
            subject: 'Nouveau projet via le portfolio — ' + name,
            from_name: 'Portfolio Rayzee'
          }, fields))
        });
    request.then(function (r) { return r.json(); }).then(function (data) {
      if (data && data.success) { form.reset(); setStatus('Merci ! Ta demande est bien envoyée, je te réponds rapidement.', 'ok'); }
      else setStatus('L’envoi a échoué. Réessaie ou écris-moi directement par e-mail.', 'err');
    }).catch(function () {
      setStatus('L’envoi a échoué. Vérifie ta connexion ou écris-moi directement par e-mail.', 'err');
    }).then(function () { btn.disabled = false; });
  });

  $('#year').textContent = new Date().getFullYear();

  /* Avatars pixel : apparition quand on arrive dessus + petite bulle */
  var buddies = $$('.buddy');
  function talk(b, ms) {
    b.classList.add('talk');
    clearTimeout(b._t);
    b._t = setTimeout(function () { b.classList.remove('talk'); }, ms || 3000);
  }
  buddies.forEach(function (b) {
    var img = $('img', b);
    img.addEventListener('mouseenter', function () { talk(b, 2400); });
    img.addEventListener('click', function () { talk(b, 2400); });
  });
  if (buddies.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('buddies-on');
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var b = e.target;
        b.classList.add('in');
        setTimeout(function () { talk(b, 3400); }, reduceMotion ? 0 : 800);
        seen.unobserve(b);
      });
    }, { threshold: 0.6 });
    buddies.forEach(function (b) { seen.observe(b); });
  }
  // Montages : il réagit quand une vidéo se lance.
  var stageBuddy = $('.buddy-assis');
  if (stageBuddy) {
    document.addEventListener('play', function (e) {
      if (!e.target.closest || !e.target.closest('#works-home')) return;
      $('.bubble', stageBuddy).textContent = 'Bon visionnage 🍿';
      talk(stageBuddy, 2600);
    }, true);
  }
})();
