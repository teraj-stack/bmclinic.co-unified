(() => {
  if (typeof window === 'undefined' || window.__bmSmoothScrollActive) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.__bmSmoothScrollActive = true;

  const LERP_RATE = 7.5;
  const html = document.documentElement;
  html.style.scrollBehavior = 'auto';

  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = 0;
  let lastTime = 0;
  let isProgrammatic = false;

  function findScrollableAncestor(target, deltaY) {
    let node = target instanceof HTMLElement ? target : null;
    while (node && node !== document.body && node !== document.documentElement) {
      if (node.hasAttribute('data-no-smooth-scroll')) return node;
      const tag = node.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return node;
      const oy = window.getComputedStyle(node).overflowY;
      if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) {
        const atTop = node.scrollTop <= 0;
        const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
        if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return node;
      }
      node = node.parentElement;
    }
    return null;
  }

  function step(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;

    const maxScroll = Math.max(0, html.scrollHeight - window.innerHeight);
    if (targetY > maxScroll) targetY = maxScroll;
    if (targetY < 0) targetY = 0;

    const alpha = 1 - Math.exp(-LERP_RATE * dt);
    currentY += (targetY - currentY) * alpha;

    const done = Math.abs(targetY - currentY) < 0.35;
    if (done) currentY = targetY;

    isProgrammatic = true;
    window.scrollTo(0, currentY);
    isProgrammatic = false;

    if (done) {
      rafId = 0;
      lastTime = 0;
    } else {
      rafId = window.requestAnimationFrame(step);
    }
  }

  window.addEventListener(
    'wheel',
    (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX) && e.deltaX !== 0) return;

      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 36;
      else if (e.deltaMode === 2) dy *= window.innerHeight * 0.85;
      if (dy === 0) return;

      if (findScrollableAncestor(e.target, dy)) return;

      e.preventDefault();
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      const maxScroll = Math.max(0, html.scrollHeight - window.innerHeight);
      targetY = Math.min(maxScroll, Math.max(0, targetY + dy));

      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(step);
      }
    },
    { passive: false }
  );

  window.addEventListener(
    'scroll',
    () => {
      if (!isProgrammatic && !rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true }
  );
})();
