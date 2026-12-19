(function () {
  var SKIN_KEY = 'bm-unified-skin';
  var HERO_KEY = 'bm-choice-home';
  var SCALE_KEY = 'bm-ui-scale';
  var CONTRAST_KEY = 'bm-wcag-contrast';
  var MOTION_KEY = 'bm-wcag-reduced-motion';
  var SKINS = [
    { id: 'obsidian-gold', label: 'Obsidian & Gold', swatch: '#dfc6a7', tag: 'Strona główna' },
    { id: 'emerald-brass', label: 'Deep Emerald & Brass', swatch: '#d4b46a', tag: 'Butikowa' },
    { id: 'ivory-stone', label: 'Swiss Ivory & Stone', swatch: '#9f825e', tag: 'Jasna' },
    { id: 'nordic-frost', label: 'Nordic Frost & Glass', swatch: '#c5d6e6', tag: 'Chłodna' },
  ];

  function getSavedSkin() {
    try {
      var val = localStorage.getItem(SKIN_KEY);
      if (val && SKINS.some(function (s) { return s.id === val; })) return val;
    } catch (e) {}
    return 'obsidian-gold';
  }

  function applySkin(skinId) {
    document.documentElement.setAttribute('data-bm-skin', skinId);
    try {
      localStorage.setItem(SKIN_KEY, skinId);
    } catch (e) {}
    var opts = document.querySelectorAll('#bm-unified-dock .bm-skin-option');
    opts.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-skin') === skinId);
    });
    var active = SKINS.find(function (s) { return s.id === skinId; }) || SKINS[0];
    var labelEl = document.getElementById('bm-skin-current-label');
    if (labelEl) labelEl.textContent = active.label;
  }

  function resolveHeroPhotoUrl() {
    try {
      var idNum = parseInt(localStorage.getItem(HERO_KEY) || '', 10);
      if (idNum >= 1 && idNum <= 91) {
        var padded = String(idNum).padStart(3, '0');
        return "url('/assets/hd_" + padded + ".webp')";
      }
    } catch (e) {}
    return "url('/assets/hd_091.webp')";
  }

  function isFirstPageHome() {
    var path = window.location.pathname || '/';
    return path === '/' && !!document.getElementById('hero');
  }

  function ensureUnifiedStylesheet() {
    if (!document.querySelector('link[href*="/bm-unified-theme.css"]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/bm-unified-theme.css?v=3';
      document.head.appendChild(link);
    }
  }

  function applyUiScale(scaleVal) {
    var allowed = ['0.9', '1', '1.12'];
    var val = allowed.indexOf(String(scaleVal)) >= 0 ? String(scaleVal) : '1';
    document.documentElement.style.setProperty('--bm-ui-scale', val);
    try {
      localStorage.setItem(SCALE_KEY, val);
    } catch (e) {}
    if (val === '1') {
      document.documentElement.style.fontSize = '';
    } else {
      document.documentElement.style.fontSize = Math.round(parseFloat(val) * 16 * 10) / 10 + 'px';
    }
    document.querySelectorAll('#bm-unified-dock .bm-scale-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-scale') === val);
    });
  }

  function applyWcagFlags() {
    try {
      var hc = localStorage.getItem(CONTRAST_KEY) === '1';
      var rm = localStorage.getItem(MOTION_KEY) === '1';
      document.documentElement.classList.toggle('bm-wcag-contrast', hc);
      document.documentElement.classList.toggle('bm-wcag-reduced-motion', rm);
      var hcBtn = document.getElementById('bm-wcag-contrast-btn');
      var rmBtn = document.getElementById('bm-wcag-motion-btn');
      if (hcBtn) hcBtn.classList.toggle('is-active', hc);
      if (rmBtn) rmBtn.classList.toggle('is-active', rm);
    } catch (e) {}
  }

  function mountUnifiedShell() {
    var curPath = (window.location && window.location.pathname) || '/';
    // Never hijack dedicated styled portals/panels with bm-unified-theme.css or dark backdrop overrides
    if (
      curPath.indexOf('/e-wizyty') === 0 ||
      curPath.indexOf('/admin') === 0 ||
      curPath.indexOf('/lekarz') === 0 ||
      curPath.indexOf('/vault') === 0 ||
      curPath.indexOf('/taskkill') === 0 ||
      curPath.indexOf('/sentinel-shield') === 0 ||
      curPath.indexOf('/sentinel-toolkit') === 0 ||
      curPath.indexOf('/strefa-pacjenta') === 0 ||
      curPath.indexOf('/bioelektryczna') === 0 ||
      curPath.indexOf('/uslugi/') === 0
    ) {
      document.body.classList.remove('bm-dark-surface', 'bm-has-backdrop');
      var staleBg = document.getElementById('bm-unified-backdrop');
      if (staleBg) staleBg.remove();
      return;
    }
    ensureUnifiedStylesheet();
    var skinId = getSavedSkin();
    applySkin(skinId);
    try {
      applyUiScale(localStorage.getItem(SCALE_KEY) || '1');
    } catch (e) {}
    applyWcagFlags();
    document.documentElement.style.setProperty('--bm-hero-photo', resolveHeroPhotoUrl());

    var onHome = isFirstPageHome();
    if (!onHome) {
      if (!document.getElementById('bm-unified-backdrop')) {
        var backdrop = document.createElement('div');
        backdrop.id = 'bm-unified-backdrop';
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(backdrop, document.body.firstChild);
      }
      document.body.classList.add('bm-has-backdrop');

      var cls = (document.body.className || '') + ' ' + (document.documentElement.className || '');
      var isDarkModule =
        /dark|bg-navy-950|bg-zinc-950|bg-slate-950/.test(cls) ||
        window.location.pathname.indexOf('/bmclinics-ai') === 0 ||
                window.location.pathname.indexOf('/superagent') === 0 ||
        window.location.pathname.indexOf('/voice-builder') === 0 ||
        window.location.pathname.indexOf('/agent-llm') === 0 ||
        window.location.pathname.indexOf('/ruta') === 0 ||
        window.location.pathname.indexOf('/myskincode') === 0 ||
        window.location.pathname.indexOf('/sentinel') === 0 ||
        window.location.pathname.indexOf('/taskkill') === 0 ||
        window.location.pathname.indexOf('/chomik') === 0 ||
        window.location.pathname.indexOf('/design-studio') === 0 ||
        window.location.pathname.indexOf('/desingstudio') === 0;
      if (isDarkModule && skinId !== 'ivory-stone') {
        document.body.classList.add('bm-dark-surface');
      }

      var inIframe = false;
      try { inIframe = window.self !== window.top; } catch (e) { inIframe = true; }

      // Keep back navigation inside the native header bar so zero fixed overlays cover top buttons
      var staleNav = document.getElementById('bm-top-left-nav');
      if (staleNav) staleNav.remove();
      var staleStyle = document.getElementById('bm-top-left-nav-style');
      if (staleStyle) staleStyle.remove();
      var rightBack = document.getElementById('bm-back-to-menu');
      if (rightBack) rightBack.style.display = '';
    }

    // Przycisk pływający #bm-skin-toggle / #bm-unified-dock usunięty na prośbę użytkownika
    var staleDock = document.getElementById('bm-unified-dock');
    if (staleDock) staleDock.remove();
  }

  function initPortalScrollParallax() {
    if (window.__bmScrollParallaxInit) return;
    window.__bmScrollParallaxInit = true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var rafId = 0;
    function syncParallax() {
      rafId = 0;
      if (document.documentElement.classList.contains('bm-wcag-reduced-motion')) return;
      var y = window.scrollY || window.pageYOffset || 0;
      if (!document.querySelector('[data-bm-parallax-bg]')) { document.documentElement.style.setProperty('--bm-scroll-y', y.toFixed(1) + 'px'); }

      if (isFirstPageHome()) return;

      var vh = window.innerHeight || 800;
      var imgs = document.querySelectorAll(
        '[data-parallax-bg] img, section img[src*="/brand/hero-"], section img[src*="/assets/"], section img[src*="/mcml/images/"]'
      );
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        if (!img || img.closest('#bm-unified-dock') || img.closest('#hero')) continue;
        var box = img.parentElement;
        if (!box) continue;
        var br = box.getBoundingClientRect();
        if (br.width < 180 || br.height < 140) continue;
        if (br.bottom < -80 || br.top > vh + 80) continue;
        var style = window.getComputedStyle(box);
        if (style.overflow !== 'hidden' && style.overflowY !== 'hidden') continue;
        if (img.dataset.bmManualParallax === '1') continue;
        var ratio = (br.top + br.height / 2 - vh / 2) / vh;
        var shift = Math.max(-28, Math.min(28, -ratio * 34));
        img.style.willChange = 'transform';
        img.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0) scale(1.10)';
      }
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(syncParallax);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.requestAnimationFrame(syncParallax);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountUnifiedShell);
  } else {
    mountUnifiedShell();
      initPortalScrollParallax();
  }
})();
