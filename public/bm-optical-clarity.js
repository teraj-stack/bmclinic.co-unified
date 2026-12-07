(function () {
  if (typeof window === 'undefined' || window.__bmOpticalClarityInit) return;
  window.__bmOpticalClarityInit = true;

  var p = (window.location && window.location.pathname) || '';
  if (
    p.indexOf('/admin') === 0 ||
    p.indexOf('/lumadepth') === 0 ||
    p.indexOf('/myskincode') === 0 ||
    p.indexOf('/diagnostyka-3d') === 0
  ) {
    return;
  }

  var STORAGE_KEY = 'bm_optical_clarity_v1';

  function injectSvgFilter() {
    if (document.getElementById('bm-optical-clarity-svg')) return;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.id = 'bm-optical-clarity-svg';
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;opacity:0;';

    var defs = document.createElementNS(ns, 'defs');

    // Calibrated optical unsharp-mask kernel (sum = 1.00 -> exact luminance preservation, zero exposure drift)
    var filter = document.createElementNS(ns, 'filter');
    filter.id = 'bm-luma-clarity';
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    var conv = document.createElementNS(ns, 'feConvolveMatrix');
    conv.setAttribute('order', '3');
    conv.setAttribute('kernelMatrix', '0 -0.18 0 -0.18 1.72 -0.18 0 -0.18 0');
    conv.setAttribute('preserveAlpha', 'true');
    filter.appendChild(conv);

    // Subtle crispness filter tuned for fine editorial ink illustrations
    var inkFilter = document.createElementNS(ns, 'filter');
    inkFilter.id = 'bm-luma-ink';
    inkFilter.setAttribute('color-interpolation-filters', 'sRGB');
    var inkConv = document.createElementNS(ns, 'feConvolveMatrix');
    inkConv.setAttribute('order', '3');
    inkConv.setAttribute('kernelMatrix', '0 -0.24 0 -0.24 1.96 -0.24 0 -0.24 0');
    inkConv.setAttribute('preserveAlpha', 'true');
    inkFilter.appendChild(inkConv);

    defs.appendChild(filter);
    defs.appendChild(inkFilter);
    svg.appendChild(defs);
    (document.body || document.documentElement).appendChild(svg);
  }

  function injectStyle() {
    if (document.getElementById('bm-optical-clarity-style')) return;
    var style = document.createElement('style');
    style.id = 'bm-optical-clarity-style';
    style.textContent = [
      'html[data-bm-optical="on"] img:not([src$=".svg"]):not([src*=".svg?"]):not([width="16"]):not([width="18"]):not([width="20"]):not([width="24"]):not([height="16"]):not([height="18"]):not([height="20"]):not([height="24"]):not(.no-optical-clarity):not(.bm-lp-icon-img) {',
      '  filter: url(#bm-luma-clarity) contrast(1.06) saturate(1.06) brightness(1.015);',
      '  image-rendering: -webkit-optimize-contrast;',
      '  backface-visibility: hidden;',
      '  transition: filter 180ms ease;',
      '}',
      'html[data-bm-optical="on"] img.bm-lp-icon-img {',
      '  filter: url(#bm-luma-ink) contrast(1.10);',
      '  image-rendering: -webkit-optimize-contrast;',
      '  backface-visibility: hidden;',
      '}',
      '@media (prefers-reduced-transparency: reduce) {',
      '  html[data-bm-optical="on"] img { filter: contrast(1.04); }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function applyState(enabled) {
    document.documentElement.setAttribute('data-bm-optical', enabled ? 'on' : 'off');
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch (_) {}
  }

  function init() {
    injectSvgFilter();
    injectStyle();
    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (_) {}
    applyState(saved !== 'off');
  }

  window.bmOpticalClarity = {
    isEnabled: function () {
      return document.documentElement.getAttribute('data-bm-optical') === 'on';
    },
    setEnabled: function (on) {
      applyState(Boolean(on));
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
