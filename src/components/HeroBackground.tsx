'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const HeroShaderCanvas = dynamic(() => import('./HeroShaderCanvas'), {
  ssr: false,
  loading: () => null,
});

function checkWebGLEligibility(): boolean {
  if (typeof window === 'undefined') return false;

  const isDesktop = window.matchMedia('(min-width: 768px)').matches;
  const isHoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const saveData = Boolean(
    nav.connection?.saveData ||
      nav.connection?.effectiveType === '2g' ||
      nav.connection?.effectiveType === 'slow-2g'
  );

  return isDesktop && isHoverCapable && noReducedMotion && !saveData;
}

export default function HeroBackground() {
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    const update = () => setEnableWebGL(checkWebGLEligibility());
    update();

    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

    mqDesktop.addEventListener('change', update);
    mqHover.addEventListener('change', update);
    mqMotion.addEventListener('change', update);

    return () => {
      mqDesktop.removeEventListener('change', update);
      mqHover.removeEventListener('change', update);
      mqMotion.removeEventListener('change', update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Graceful CSS gradient mesh fallback (subtly pulses on mobile/desktop; static on reduced-motion) */}
      <div className="hero-gradient-mesh absolute -inset-[10%]" />

      {/* WebGL fluid distortion shader (desktop + hover-capable + no reduced motion only) */}
      {enableWebGL && <HeroShaderCanvas />}

      {/* Subtle architectural dot grid overlay */}
      <div className="dot-bg absolute inset-0 opacity-60" />
    </div>
  );
}
