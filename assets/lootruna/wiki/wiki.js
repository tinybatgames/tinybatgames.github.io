/* Lootruna Wiki: arama + mobil menü. Kaynak: lootrunarpg/Tools/Wiki/wiki.js */
(function () {
  var q = document.getElementById('q'), box = document.getElementById('hits'), sel = -1, root = document.body.dataset.root;
  function fold(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/ı/g, 'i'); }
  function close() { box.classList.remove('on'); sel = -1; }
  function show() {
    var t = fold(q.value.trim());
    box.textContent = ''; sel = -1;
    if (!t) return close();
    var hits = [];
    (window.WIKI || []).forEach(function (r) {
      var n = fold(r[0]), i = n.indexOf(t);
      if (i < 0 && r[4]) { n = fold(r[4]); i = n.indexOf(t); }   // İngilizce adıyla da bulunur
      if (i >= 0) hits.push([i === 0 ? 0 : n[i - 1] === ' ' ? 1 : 2, n.length, r]);
    });
    hits.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    hits.slice(0, 12).forEach(function (h) {
      var r = h[2], a = document.createElement('a'), s = document.createElement('small');
      a.href = r[2];
      if (r[3]) { var im = document.createElement('img'); im.src = root + 'assets/lootruna/' + r[3]; im.alt = ''; a.appendChild(im); }
      a.appendChild(document.createTextNode(r[0])); s.textContent = r[1]; a.appendChild(s); box.appendChild(a);
    });
    if (!hits.length) { var p = document.createElement('p'); p.textContent = document.body.dataset.none; box.appendChild(p); }
    box.classList.add('on');
  }
  q.addEventListener('input', show);
  q.addEventListener('focus', show);
  q.addEventListener('keydown', function (e) {
    var a = box.querySelectorAll('a');
    if (e.key === 'Escape') { close(); q.blur(); }
    else if (e.key === 'Enter' && a.length) location.href = a[Math.max(sel, 0)].href;
    else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && a.length) {
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : a.length - 1) + (sel < 0 && e.key === 'ArrowUp' ? 1 : 0)) % a.length;
      a.forEach(function (x, i) { x.classList.toggle('sel', i === sel); });
      a[sel].scrollIntoView({ block: 'nearest' });
    }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.find')) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
  // Dil listesi: dışarı dokununca kapanır; bölüm çapası dil değişince korunur
  var lang = document.querySelector('.lang');
  document.addEventListener('click', function (e) { if (!e.target.closest('.lang')) lang.open = false; });
  lang.addEventListener('click', function (e) { if (e.target.hreflang && location.hash) e.target.href = e.target.href.split('#')[0] + location.hash; });
  // Mobil: üst menü düğmesi yan menüyü de açar
  var t = document.querySelector('.nav-toggle'), side = document.querySelector('.side');
  document.querySelector('.nav-links').classList.add('wiki-links');
  t.addEventListener('click', function () { document.querySelector('.nav-links').classList.remove('open'); side.classList.toggle('open'); t.setAttribute('aria-expanded', side.classList.contains('open')); if (side.classList.contains('open')) scrollTo(0, 0); });
  // Görev bağlantısı (#gorev): ilgili satırı aç
  function openHash() { var d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } }
  window.addEventListener('hashchange', openHash); openHash();
})();
