'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

type GestureMode = 'idle' | 'back' | 'home';

const EXCLUDED_PREFIXES = [
  '/admin/visual-sitemap',
  '/design-studio',
  '/desingstudio',
  '/myskincode-ai',
  '/bmclinics-ai',
  '/cml',
  '/chronos-sandbox',
];

function isGestureBlockedTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (
    target.closest(
      'canvas, [data-no-gesture], input, textarea, select, [contenteditable="true"], .leaflet-container'
    )
  ) {
    return true;
  }
  // Do not hijack horizontal swipe inside horizontally scrollable containers
  let node: HTMLElement | null = target;
  while (node && node !== document.body) {
    if (node.scrollWidth > node.clientWidth + 4 && node.scrollLeft > 0) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

function getTouchDistance(touches: TouchList): number {
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

export default function GestureNavigationShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<GestureMode>('idle');
  const [progress, setProgress] = useState<number>(0); // 0..1
  const [committing, setCommitting] = useState<boolean>(false);

  const modeRef = useRef<GestureMode>('idle');
  const progressRef = useRef<number>(0);
  const hapticFiredRef = useRef<boolean>(false);
  const wheelResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelAccumXRef = useRef<number>(0);
  const wheelAccumPinchRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  const isExcludedRoute =
    !pathname ||
    pathname === '/' ||
    EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  const setGestureState = useCallback((nextMode: GestureMode, nextProgress: number) => {
    modeRef.current = nextMode;
    progressRef.current = nextProgress;
    setMode(nextMode);
    setProgress(nextProgress);
    if (nextProgress >= 1 && !hapticFiredRef.current) {
      hapticFiredRef.current = true;
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(12);
      }
    } else if (nextProgress < 0.7) {
      hapticFiredRef.current = false;
    }
  }, []);

  const resetGesture = useCallback(() => {
    wheelAccumXRef.current = 0;
    wheelAccumPinchRef.current = 0;
    hapticFiredRef.current = false;
    setCommitting(false);
    setGestureState('idle', 0);
  }, [setGestureState]);

  const commitNavigation = useCallback(
    (targetMode: 'back' | 'home') => {
      setCommitting(true);
      setGestureState(targetMode, 1);

      const delay = reducedMotionRef.current ? 0 : 170;
      window.setTimeout(() => {
        if (targetMode === 'home') {
          router.push('/');
        } else if (window.history.length > 1) {
          router.back();
        } else {
          router.push('/');
        }
        // Fallback reset in case navigation stays on the same route
        window.setTimeout(() => {
          resetGesture();
        }, 420);
      }, delay);
    },
    [resetGesture, router, setGestureState]
  );

  // Reset cleanly on every route change
  useEffect(() => {
    resetGesture();
  }, [pathname, resetGesture]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (isExcludedRoute) return;

    let touchMode: 'idle' | 'back' | 'two_finger' = 'idle';
    let startX = 0;
    let startY = 0;
    let initialPinchDist = 0;
    let twoFingerMidX = 0;
    let twoFingerMidY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (committing) return;

      if (e.touches.length === 2) {
        // 2 palce (działa także nad canvasem 3D):
        // - poziomy ruch 2 palcami (L→P lub P→L) = powrót do poprzedniego ekranu
        // - zwężenie 2 palców (pinch-in) = wyjście do menu głównego
        initialPinchDist = getTouchDistance(e.touches);
        twoFingerMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        twoFingerMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        touchMode = 'two_finger';
        return;
      }

      if (isGestureBlockedTarget(e.target)) return;

      if (e.touches.length === 1) {
        const t = e.touches[0];
        // Left-edge swipe right -> back to previous screen
        if (t.clientX <= 42) {
          touchMode = 'back';
          startX = t.clientX;
          startY = t.clientY;
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchMode === 'idle' || committing) return;

      if (touchMode === 'two_finger' && e.touches.length === 2) {
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const dxAbs = Math.abs(midX - twoFingerMidX);
        const dyAbs = Math.abs(midY - twoFingerMidY);
        const currentDist = getTouchDistance(e.touches);
        const shrinkRatio = initialPinchDist > 60 ? (initialPinchDist - currentDist) / initialPinchDist : 0;

        // 1. Dwupalcowy gest poziomy (z lewej na prawo LUB z prawej na lewo) -> Powrót wstecz
        if (dxAbs >= 18 && dxAbs > dyAbs * 1.2 && Math.abs(shrinkRatio) < 0.24) {
          const next = Math.min(1, Math.max(0, (dxAbs - 16) / 92));
          setGestureState('back', next);
          return;
        }

        // 2. Zwężenie 2 palców (pinch-in) -> Menu główne
        if (initialPinchDist > 60 && shrinkRatio > 0.06) {
          const next = Math.min(1, Math.max(0, (shrinkRatio - 0.06) / 0.24));
          setGestureState('home', next);
        } else {
          setGestureState('idle', 0);
        }
        return;
      }

      if (touchMode === 'back' && e.touches.length === 1) {
        const dx = e.touches[0].clientX - startX;
        const dy = Math.abs(e.touches[0].clientY - startY);
        if (dx < 8 || dy > dx * 0.75) {
          if (dx < 4) {
            touchMode = 'idle';
            setGestureState('idle', 0);
          }
          return;
        }
        const next = Math.min(1, Math.max(0, (dx - 10) / 110));
        setGestureState('back', next);
      }
    };

    const onTouchEnd = () => {
      if (touchMode === 'idle') return;
      const activeMode = modeRef.current;
      const finalProgress = progressRef.current;
      touchMode = 'idle';
      initialPinchDist = 0;

      if ((activeMode === 'back' || activeMode === 'home') && finalProgress >= 0.85) {
        commitNavigation(activeMode);
      } else {
        resetGesture();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (committing) return;
      if (isGestureBlockedTarget(e.target)) return;

      // 1. Trackpad pinch-in (ctrlKey + positive deltaY on macOS/Windows precision trackpads) -> Main Menu
      if (e.ctrlKey && e.deltaY > 0) {
        e.preventDefault();
        wheelAccumPinchRef.current += e.deltaY;
        const next = Math.min(1, wheelAccumPinchRef.current / 55);
        setGestureState('home', next);

        if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
        if (next >= 1) {
          wheelAccumPinchRef.current = 0;
          commitNavigation('home');
        } else {
          wheelResetTimerRef.current = setTimeout(resetGesture, 260);
        }
        return;
      }

      // 2. Trackpad 2-finger horizontal swipe right at left edge (scrollX === 0) -> Back
      if (
        !e.ctrlKey &&
        window.scrollX <= 0 &&
        e.deltaX < -6 &&
        Math.abs(e.deltaX) > Math.abs(e.deltaY) * 2.1
      ) {
        wheelAccumXRef.current += Math.abs(e.deltaX);
        const next = Math.min(1, wheelAccumXRef.current / 140);
        setGestureState('back', next);

        if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
        if (next >= 1) {
          wheelAccumXRef.current = 0;
          commitNavigation('back');
        } else {
          wheelResetTimerRef.current = setTimeout(resetGesture, 260);
        }
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('wheel', onWheel);
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
    };
  }, [commitNavigation, committing, isExcludedRoute, resetGesture, setGestureState]);

  const isActive = mode !== 'idle' && progress > 0.02;

  // IMPORTANT: Keep style completely clean (no transform) when idle so fixed-position children behave 100% natively.
  const activeStyle: React.CSSProperties | undefined =
    isActive && !reducedMotionRef.current
      ? mode === 'back'
        ? {
            transform: `translate3d(${Math.round(progress * (committing ? 110 : 56))}px, 0, 0) scale(${(
              1 -
              progress * 0.045
            ).toFixed(4)}) rotate(${(progress * 1.15).toFixed(2)}deg)`,
            borderRadius: `${Math.round(progress * 26)}px`,
            opacity: committing ? 0.45 : Number((1 - progress * 0.14).toFixed(3)),
            boxShadow: `0 28px 70px -18px rgba(15, 23, 42, ${(progress * 0.28).toFixed(2)})`,
            transition: committing
              ? 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
              : 'none',
            willChange: 'transform, opacity',
            transformOrigin: 'center center',
            overflow: 'hidden',
          }
        : {
            transform: `scale(${(1 - progress * (committing ? 0.16 : 0.11)).toFixed(4)}) translate3d(0, ${Math.round(
              progress * 14
            )}px, 0)`,
            borderRadius: `${Math.round(progress * 32)}px`,
            opacity: committing ? 0.4 : Number((1 - progress * 0.18).toFixed(3)),
            boxShadow: `0 32px 84px -18px rgba(15, 23, 42, ${(progress * 0.34).toFixed(2)})`,
            transition: committing
              ? 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
              : 'none',
            willChange: 'transform, opacity',
            transformOrigin: 'center 35%',
            overflow: 'hidden',
          }
      : undefined;

  return (
    <>
      {isActive && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 top-20 z-[120] flex justify-center px-4"
        >
          <div
            className="inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-[#121626]/82 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_18px_40px_rgba(12,16,32,0.34)] backdrop-blur-xl"
            style={{
              transform: `scale(${(0.9 + progress * 0.12).toFixed(3)})`,
              opacity: Math.min(1, progress * 1.4),
            }}
          >
            <span aria-hidden="true" className="text-base leading-none">
              {mode === 'back' ? '←' : '⌂'}
            </span>
            <span>
              {mode === 'back'
                ? progress >= 0.85
                  ? 'Puść, aby wrócić do poprzedniego ekranu'
                  : 'Przesuń, aby wrócić wstecz'
                : progress >= 0.85
                  ? 'Puść, aby przejść do menu głównego'
                  : 'Zbliż palce, aby wyjść do menu głównego'}
            </span>
          </div>
        </div>
      )}

      <div ref={containerRef} className="relative z-[2] flex-1" style={activeStyle}>
        {children}
      </div>
    </>
  );
}
