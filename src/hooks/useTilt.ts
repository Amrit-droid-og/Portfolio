'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

interface UseTiltOptions {
  maxTiltDeg?: number;
  maxParallaxPx?: number;
}

function canTilt(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
}

/**
 * Lightweight 3D tilt + opposite cover-image parallax hook using CSS custom properties.
 * Gated behind `(hover: hover)` and `(prefers-reduced-motion: no-preference)`.
 */
export function useTilt<T extends HTMLElement = HTMLElement>({
  maxTiltDeg = 5,
  maxParallaxPx = 8,
}: UseTiltOptions = {}) {
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const reset = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = ref.current;
    if (!el) return;
    el.dataset.tilting = 'false';
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--parallax-x', '0px');
    el.style.setProperty('--parallax-y', '0px');
  }, []);

  const onMouseMove = useCallback(
    (e: ReactMouseEvent<T>) => {
      const el = ref.current;
      if (!el || !canTilt()) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        // Normalized [-0.5, 0.5]
        const px = (clientX - rect.left) / rect.width - 0.5;
        const py = (clientY - rect.top) / rect.height - 0.5;

        const rx = -(py * 2 * maxTiltDeg);
        const ry = px * 2 * maxTiltDeg;

        // Parallax moves cover image slightly opposite to the mouse
        const parallaxX = -(px * 2 * maxParallaxPx);
        const parallaxY = -(py * 2 * (maxParallaxPx * 0.75));

        node.dataset.tilting = 'true';
        node.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
        node.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
        node.style.setProperty('--parallax-x', `${parallaxX.toFixed(2)}px`);
        node.style.setProperty('--parallax-y', `${parallaxY.toFixed(2)}px`);
      });
    },
    [maxTiltDeg, maxParallaxPx]
  );

  const onMouseLeave = useCallback(() => {
    reset();
  }, [reset]);

  return {
    ref,
    reset,
    handlers: {
      onMouseMove,
      onMouseLeave,
    },
  };
}
