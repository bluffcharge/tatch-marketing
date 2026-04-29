// Mobile drawer + loading splash for the Tatch marketing site.

(function () {
  // ---------- Mobile drawer ----------
  const menuBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const drawer = document.querySelector('[data-drawer]');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  // ---------- Loading splash (homepage, once per session) ----------
  const splash = document.querySelector('[data-splash]');
  if (splash) {
    const seen = sessionStorage.getItem('tatch-splash-seen');
    if (seen) {
      splash.remove();
    } else {
      const counter = splash.querySelector('[data-splash-pct]');
      const bar = splash.querySelector('[data-splash-bar]');
      const start = performance.now();
      const dur = 1700;
      function tick(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 2.5);
        const pct = Math.round(eased * 100);
        if (counter) counter.textContent = pct + '%';
        if (bar) bar.style.transform = 'scaleX(' + eased + ')';
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          splash.classList.add('is-done');
          sessionStorage.setItem('tatch-splash-seen', '1');
          setTimeout(function () { splash.remove(); }, 600);
        }
      }
      requestAnimationFrame(tick);
    }
  }

  // ---------- Mark active nav link ----------
  const path = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');
  document.querySelectorAll('[data-nav-link]').forEach(function (el) {
    const href = el.getAttribute('href') || '';
    const norm = href.replace(/index\.html$/, '').replace(/\/$/, '');
    if (norm && norm === path) el.setAttribute('aria-current', 'page');
  });
})();
