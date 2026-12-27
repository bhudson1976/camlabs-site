/* CamLabs AI: phone menu. Below 760px wide, the header shows the logo and a
   menu button; the button opens a panel with every link from that page's nav. */
(function () {
  var BP = 760;
  var nav = document.querySelector('nav');
  if (!nav || nav.querySelector('.cl-menu-btn')) return;
  var brand = nav.querySelector('a.brand');
  var links = Array.prototype.filter.call(nav.querySelectorAll(':scope > a'), function (a) { return a !== brand; });
  if (!links.length) return;

  var css = document.createElement('style');
  css.textContent =
    '.cl-menu-btn{display:none;margin-left:auto;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);' +
    'color:#e8ecf5;border-radius:10px;width:44px;height:40px;align-items:center;justify-content:center;cursor:pointer;padding:0;}' +
    '.cl-menu-btn svg{width:22px;height:22px;}' +
    '.cl-menu-panel{display:none;}' +
    '@media (max-width:' + BP + 'px){' +
      'nav.cl-has-menu{flex-wrap:nowrap !important;justify-content:space-between !important;gap:10px !important;}' +
      'nav.cl-has-menu > a:not(.brand){display:none !important;}' +
      'nav.cl-has-menu .cl-menu-btn{display:inline-flex;}' +
      'nav.cl-has-menu a.brand{margin-right:auto;}' +
      '.cl-menu-panel.open{display:flex;flex-direction:column;position:absolute;left:0;right:0;top:100%;' +
        'background:rgba(11,15,25,0.98);border-bottom:1px solid rgba(255,255,255,0.10);padding:8px 16px 16px;z-index:50;' +
        'box-shadow:0 24px 40px -20px rgba(0,0,0,0.8);}' +
      '.cl-menu-panel a{color:#e8ecf5 !important;text-decoration:none;font-size:1.05rem;font-weight:500;padding:14px 4px;' +
        'border-bottom:1px solid rgba(255,255,255,0.07);display:block !important;background:none !important;border-radius:0 !important;box-shadow:none !important;}' +
      '.cl-menu-panel a:last-child{border-bottom:none;}' +
      '.cl-menu-panel a.cl-cta{margin-top:12px;text-align:center;border-radius:12px !important;color:#fff !important;font-weight:600;border:none;' +
        'background:linear-gradient(135deg,#5b8cff,#8b5cf6) !important;}' +
    '}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cl-menu-btn';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  var panel = document.createElement('div');
  panel.className = 'cl-menu-panel';
  panel.setAttribute('role', 'menu');
  var ctas = [];
  links.forEach(function (a) {
    var c = document.createElement('a');
    c.href = a.getAttribute('href');
    c.textContent = a.textContent.trim();
    if (a.target) c.target = a.target;
    var isCta = /\b(navcta|cta)\b/.test(a.className);
    if (isCta) { c.className = 'cl-cta'; ctas.push(c); } else { panel.appendChild(c); }
    c.addEventListener('click', function () { close(); });
  });
  ctas.forEach(function (c) { panel.appendChild(c); });

  if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
  nav.classList.add('cl-has-menu');
  nav.appendChild(btn);
  nav.appendChild(panel);

  function close() { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = panel.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', function () { if (window.innerWidth > BP) close(); });
})();
