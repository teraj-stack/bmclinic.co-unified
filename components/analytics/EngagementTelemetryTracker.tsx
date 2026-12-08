'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const PREV_PATH_KEY = 'bm_telemetry_prev_path_v1';

function detectDevice(): 'MOBILE' | 'DESKTOP' | 'TABLET' {
  if (typeof window === 'undefined') return 'DESKTOP';
  const w = window.innerWidth;
  if (w <= 767) return 'MOBILE';
  if (w <= 1024) return 'TABLET';
  return 'DESKTOP';
}

function readScrollPct(): number {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 0;
  const doc = document.documentElement;
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
  return Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
}

export default function EngagementTelemetryTracker() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | undefined>(undefined);
  const stateRef = useRef({
    path: '/',
    fromPath: undefined as string | undefined,
    startedAt: Date.now(),
    activeMs: 0,
    lastVisibleAt: Date.now(),
    clicks: 0,
    ctaClicks: 0,
    maxScrollPct: 0,
    interactedSections: new Set<string>(),
    flushed: false,
  });

  useEffect(() => {
    const currentPath = pathname || '/';
    let fromPath = prevPathRef.current;
    if (!fromPath && typeof window !== 'undefined') {
      try {
        fromPath = window.sessionStorage.getItem(PREV_PATH_KEY) || undefined;
      } catch {
        // ignore storage errors
      }
    }
    if (fromPath === currentPath) fromPath = undefined;

    const now = Date.now();
    stateRef.current = {
      path: currentPath,
      fromPath,
      startedAt: now,
      activeMs: 0,
      lastVisibleAt: document.visibilityState === 'visible' ? now : 0,
      clicks: 0,
      ctaClicks: 0,
      maxScrollPct: readScrollPct(),
      interactedSections: new Set<string>(),
      flushed: false,
    };

    const onVisibility = () => {
      const t = Date.now();
      if (document.visibilityState === 'hidden') {
        if (stateRef.current.lastVisibleAt) {
          stateRef.current.activeMs += t - stateRef.current.lastVisibleAt;
          stateRef.current.lastVisibleAt = 0;
        }
      } else {
        stateRef.current.lastVisibleAt = t;
      }
    };

    const onScroll = () => {
      const pct = readScrollPct();
      if (pct > stateRef.current.maxScrollPct) {
        stateRef.current.maxScrollPct = pct;
      }
    };

    const onClick = (ev: MouseEvent) => {
      stateRef.current.clicks += 1;
      const target = ev.target as HTMLElement | null;
      if (!target) return;
      const cta = target.closest(
        'a[href*="/rezerwacja"], a[href^="tel:"], button[data-cta], a[href*="/cennik"], a[href*="/sklep"], a[href*="/strefa-pacjenta"], a[href*="/lp"]'
      );
      if (cta) stateRef.current.ctaClicks += 1;
      const sec = target.closest('[data-track-section]') as HTMLElement | null;
      if (sec?.dataset.trackSection) {
        stateRef.current.interactedSections.add(sec.dataset.trackSection);
      }
    };

    const flush = (isExit: boolean) => {
      const s = stateRef.current;
      if (s.flushed) return;
      if (s.path.startsWith('/admin') || s.path.startsWith('/api')) return;
      s.flushed = true;
      const t = Date.now();
      const dwellSec = Math.round((t - s.startedAt) / 1000);
      const activeTotal =
        s.activeMs + (s.lastVisibleAt ? t - s.lastVisibleAt : 0);
      const attentionSec = Math.round(activeTotal / 1000);

      const allTracked = Array.from(document.querySelectorAll<HTMLElement>('[data-track-section]'))
        .map((el) => el.dataset.trackSection || '')
        .filter(Boolean);
      const ignoredSections = allTracked.filter((name) => !s.interactedSections.has(name)).slice(0, 8);

      const payload = JSON.stringify({
        path: s.path,
        fromPath: s.fromPath,
        device: detectDevice(),
        dwellSec,
        attentionSec,
        maxScrollPct: s.maxScrollPct,
        clicks: s.clicks,
        ctaClicks: s.ctaClicks,
        ignoredSections,
        exitAfterSec: isExit ? dwellSec : undefined,
      });

      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(
            '/api/analytics/engagement',
            new Blob([payload], { type: 'application/json' })
          );
        } else {
          fetch('/api/analytics/engagement', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            keepalive: true,
          }).catch(() => {});
        }
      } catch {
        // Silent fail — never block navigation
      }
    };

    const onPageHide = () => flush(true);

    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('click', onClick, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', onPageHide);

    return () => {
      prevPathRef.current = currentPath;
      try {
        window.sessionStorage.setItem(PREV_PATH_KEY, currentPath);
      } catch {
        // ignore
      }
      flush(false);
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [pathname]);

  return null;
}
