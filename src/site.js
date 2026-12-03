// Interacciones del portfolio: menú mobile, copiar email, tabs y theming del design system,
// carrusel de pantallas y animaciones (entradas al hacer scroll, contadores, tipeo).
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // Menú mobile
  var nav = $('.nav'), btn = $('.menu-btn');
  if (nav && btn) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav-links a', nav).forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Copiar email
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      var done = function () { var t = b.textContent; b.textContent = b.getAttribute('data-done') || 'Copied ✓'; setTimeout(function () { b.textContent = t; }, 1600); };
      var fallback = function () {
        var code = document.getElementById(b.getAttribute('aria-controls'));
        if (code) { var r = document.createRange(); r.selectNodeContents(code); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
        else fallback();
      } catch (e) { fallback(); }
    });
  });

  // Tabs del design system
  $$('.tabs').forEach(function (group) {
    $$('button', group).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', group).forEach(function (o) { o.classList.remove('on'); o.setAttribute('aria-selected', 'false'); });
        b.classList.add('on'); b.setAttribute('aria-selected', 'true');
      });
    });
  });

  // Theming multimarca
  $$('.theme-demo').forEach(function (demo) {
    var store = $('.store', demo), logo = $('.st-logo b', demo);
    $$('.seg button', demo).forEach(function (b) {
      b.addEventListener('click', function () {
        var brand = b.getAttribute('data-brand');
        $$('.seg button', demo).forEach(function (o) { var on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        store.classList.remove('brand-a', 'brand-b'); store.classList.add('brand-' + brand);
        if (logo) logo.textContent = brand.toUpperCase();
      });
    });
  });

  // Carrusel de pantallas
  $$('.band').forEach(function (band) {
    var track = $('.phones', band);
    $$('.car-btn', band).forEach(function (b) {
      b.addEventListener('click', function () {
        var col = $('.ph-col', track); var step = col ? col.getBoundingClientRect().width + 32 : 330;
        track.scrollBy({ left: step * Number(b.getAttribute('data-dir')), behavior: 'smooth' });
      });
    });
  });

  // ---------- Animaciones ----------
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anim');

  function countUp(node) {
    if (node.__counted) return; node.__counted = true;
    var txt = node.textContent, from = txt.indexOf('→') + 1;
    var m = /\d+(?:[.,]\d+)?/.exec(txt.slice(from));
    if (!m) return;
    var start = from + m.index, raw = m[0];
    var sep = raw.indexOf(',') > -1 ? ',' : raw.indexOf('.') > -1 ? '.' : null;
    var dec = sep ? raw.split(sep)[1].length : 0, target = parseFloat(raw.replace(',', '.'));
    var pre = txt.slice(0, start), post = txt.slice(start + raw.length), t0 = null, dur = 1300;
    function frame(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      var v = (target * e).toFixed(dec); if (sep) v = v.replace('.', sep);
      node.textContent = pre + v + post;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function counters(el) { (el.matches && el.matches('[data-count]') ? [el] : []).concat($$('[data-count]', el)).forEach(countUp); }

  var SEL = '[data-reveal], .kpis .kpi, .block-head, .case-row, .pillar, .about .rows, .tiles .tile, .sec-head, .sec-body > :not(.fig), .ph-col, .next';
  var els = $$(SEL), vh = window.innerHeight;
  var io = new IntersectionObserver(function (entries) {
    var batch = entries.filter(function (e) { return e.isIntersecting; });
    batch.forEach(function (e, i) {
      var el = e.target;
      el.style.transitionDelay = (i % 5) * 90 + 'ms';
      el.classList.remove('rv-wait');
      counters(el);
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  els.forEach(function (el) {
    el.classList.add('rv');
    if (el.getBoundingClientRect().top < vh * 0.94) { counters(el); return; }
    el.classList.add('rv-wait');
    io.observe(el);
  });

  // Tipeo en la búsqueda del e-commerce
  $$('.typed[data-type]').forEach(function (node) {
    var word = node.getAttribute('data-type'), i = 0, dir = 1;
    node.textContent = '';
    (function tick() {
      i += dir; node.textContent = word.slice(0, i);
      var wait = dir > 0 ? 130 : 45;
      if (i === word.length) { dir = -1; wait = 2200; }
      else if (i === 0) { dir = 1; wait = 600; }
      setTimeout(tick, wait);
    })();
  });
})();
