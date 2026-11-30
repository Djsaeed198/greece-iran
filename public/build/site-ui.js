/* ============================================================
   Greece-Iran · UI effects runtime
   - tags page family for per-page button design
   - scroll reveal, sticky header accent, reading progress, back-to-top
   Works on the React app and on the static article pages.
   ============================================================ */
(function () {
  'use strict';
  var doc = document;
  var html = doc.documentElement;
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  html.classList.add('ui-js');
  if (reduce) return;

  /* ---------- page family ---------- */
  var MAP = {
    rahnama: 'rahnama', routes: 'routes', cities: 'cities', map: 'cities',
    tools: 'tools', greece: 'greece', articles: 'articles',
    about: 'info', contact: 'info', glossary: 'info', official: 'info',
    directory: 'info', study: 'info', khadamat: 'info',
    deadlines: 'urgent', emergency: 'urgent', events: 'urgent',
    scams: 'urgent', mistakes: 'urgent'
  };
  function pageKey() {
    var seg = (location.pathname || '/').split('/').filter(Boolean);
    if (!seg.length) return 'home';
    if (seg[0] === 'index.html') return 'home';
    return MAP[seg[0]] || 'info';
  }
  function setPage() {
    if (!doc.body) return;
    doc.body.dataset.page = pageKey();
  }
  setPage();
  window.addEventListener('popstate', function () { setPage(); });
  ['pushState', 'replaceState'].forEach(function (m) {
    var orig = history[m];
    if (typeof orig !== 'function') return;
    history[m] = function () {
      var r = orig.apply(this, arguments);
      setPage();
      return r;
    };
  });

  /* ---------- scroll reveal ---------- */
  var SELECTOR = [
    '.post-grid > *', '.article-grid > *', '.grid > .card', '.grid > .tile',
    '.section__head', '.section-title', '.page-head h1', '.page-head .lead',
    '.city', '.event', '.case', '.post-card', '.stat-card', '.tool',
    '.faq details', '.prose > h2', '.steps > li', '.cta', '.hero-img',
    '.feature-post', '.answer', '.lesson'
  ].join(',');

  var seen = new WeakSet();
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        if (en.isIntersecting) {
          en.target.classList.add('ui-in');
          io.unobserve(en.target);
        }
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
  }

  function tag(el, index) {
    if (seen.has(el) || el.classList.contains('ui-reveal')) return;
    if (el.closest('aside, .layout__aside, .toc, .read-progress, .ui-top')) return;
    if (el.classList.contains('prose')) return;
    var h = el.offsetHeight;
    if (h > 1400) return; /* never defer a very tall block */
    seen.add(el);
    el.classList.add('ui-reveal');
    el.style.setProperty('--ui-i', String(index % 6));
    if (io) io.observe(el); else el.classList.add('ui-in');
  }

  function scan(root) {
    var nodes = root.querySelectorAll(SELECTOR);
    var counter = {};
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.parentNode;
      counter[key] = counter[key] || 0;
      tag(el, counter[key]++);
    }
  }
  scan(doc);

  /* React renders after this script; watch for new nodes. */
  if ('MutationObserver' in window) {
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        setPage();
        scan(doc.body);
        syncTop();
      });
    });
    mo.observe(doc.body, { childList: true, subtree: true });
  }

  /* ---------- sticky header accent ---------- */
  var header = doc.querySelector('header.site') || doc.querySelector('.header');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.pageYOffset || doc.documentElement.scrollTop;
      if (header) header.classList.toggle('is-stuck', y > 8);
      progress(y);
      syncTop(y);
    });
  }

  /* ---------- reading progress ---------- */
  var isArticle = /^\/articles\/[^/]+\/?$/.test(location.pathname);
  var fill = null;
  if (isArticle) {
    var bar = doc.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    fill = doc.createElement('div');
    fill.className = 'read-progress__fill';
    bar.appendChild(fill);
    doc.body.appendChild(bar);
  }
  function progress(y) {
    if (!fill) return;
    var h = doc.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
    fill.style.width = (p * 100).toFixed(2) + '%';
  }

  /* ---------- back to top ---------- */
  var top = doc.createElement('button');
  top.type = 'button';
  top.className = 'ui-top';
  top.setAttribute('aria-label', 'بازگشت به بالای صفحه');
  top.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  doc.body.appendChild(top);
  function syncTop(y) {
    if (typeof y !== 'number') y = window.pageYOffset || doc.documentElement.scrollTop;
    top.classList.toggle('is-on', y > 620);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  syncTop();
})();
