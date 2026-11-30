/* بخش «تازه‌ترین مقاله‌ها» در صفحهٔ خانه (بدون تغییر در باندل اپ) */
(function () {
  'use strict';
  var ITEMS = [
    ['iran-greece-media-perception', 'تصویر یونان و ایران در رسانه‌ها و نگاه فرهنگی دو ملت', 'greece-iran-media-perception-2026.jpg'],
    ['iran-greece-trade-opportunities', 'فرصت‌های تجاری و اقتصادی ایران و یونان'],
    ['iranians-in-greece', 'ایرانیان در یونان؛ جامعه، کسب‌وکار و تجربهٔ مهاجرت'],
    ['persian-greek-literature-myths', 'تأثیر متقابل ادبیات و اسطوره‌های ایرانی و یونانی'],
    ['iran-greece-historical-relations', 'روابط تاریخی ایران و یونان؛ از جنگ‌های پارس تا فرهنگ'],
    ['best-cities', 'بهترین شهرهای یونان برای زندگی و مهاجرت']
  ];

  var CSS = ''
    + '#home-articles{padding:44px 0 8px;border-top:1px solid #e3ebef;margin-top:34px}'
    + '#home-articles .ha-in{max-width:1140px;margin:0 auto;padding:0 18px}'
    + '#home-articles .ha-head{display:flex;align-items:baseline;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:18px}'
    + '#home-articles h2{font-size:1.35rem;margin:0;color:#0e3a4c;font-weight:800;line-height:1.7}'
    + '#home-articles .ha-sub{margin:6px 0 0;color:#5c7480;font-size:.9rem;line-height:1.9}'
    + '#home-articles .ha-all{color:#1b5e7b;font-weight:800;font-size:.92rem;text-decoration:none;white-space:nowrap}'
    + '#home-articles .ha-all:hover{text-decoration:underline}'
    + '#home-articles .ha-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}'
    + '#home-articles .ha-card{display:flex;flex-direction:column;background:#fff;border:1px solid #e3ebef;border-radius:14px;overflow:hidden;text-decoration:none;box-shadow:0 1px 2px rgba(14,58,76,.06);transition:box-shadow .18s,border-color .18s}'
    + '#home-articles .ha-card:hover{box-shadow:0 6px 18px rgba(14,58,76,.12);border-color:#bcd2dc}'
    + '#home-articles .ha-card img{display:block;width:100%;height:auto;aspect-ratio:1392/752;object-fit:cover}'
    + '#home-articles .ha-card span{padding:12px 14px;color:#0e3a4c;font-weight:700;font-size:.94rem;line-height:1.8}'
    + '@media(max-width:900px){#home-articles .ha-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    + '@media(max-width:620px){#home-articles{padding:34px 0 4px}#home-articles .ha-grid{grid-template-columns:1fr}#home-articles h2{font-size:1.15rem}}';

  function build() {
    var sec = document.createElement('section');
    sec.id = 'home-articles';
    sec.setAttribute('aria-labelledby', 'home-articles-title');

    var cards = ITEMS.map(function (it, i) {
      return '<a class="ha-card" href="/articles/' + it[0] + '/">'
        + '<img src="/assets/articles/' + (it[2] || it[0] + '.jpg') + '" alt="" width="1392" height="752" loading="' + (i < 3 ? 'eager' : 'lazy') + '" decoding="async">'
        + '<span>' + it[1] + '</span></a>';
    }).join('');

    sec.innerHTML = '<style>' + CSS + '</style>'
      + '<div class="ha-in">'
      + '<div class="ha-head"><div>'
      + '<h2 id="home-articles-title">تازه‌ترین مقاله‌های یونان‌نشین</h2>'
      + '<p class="ha-sub">دربارهٔ زندگی، اقامت، فرهنگ و اقتصاد یونان — همراه با راهنمای گام‌به‌گام.</p>'
      + '</div><a class="ha-all" href="/articles/">همهٔ ۲۰ مقاله ←</a></div>'
      + '<div class="ha-grid">' + cards + '</div>'
      + '</div>';
    return sec;
  }

  var tries = 0;
  function mount() {
    if (document.getElementById('home-articles')) return;
    var root = document.getElementById('root');
    var footer = root ? root.querySelector('footer') : null;
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(build(), footer);
      return;
    }
    if (root && root.children.length && tries > 18) {
      root.appendChild(build());
      return;
    }
    if (++tries > 120) return;
    setTimeout(mount, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
