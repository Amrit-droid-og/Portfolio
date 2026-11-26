'use client';

import { useEffect, useRef, useState } from 'react';

export default function AuraBackground({ className = '' }) {
  const containerRef = useRef(null);
  const orbRef = useRef(null);
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = navigator.connection;
    const saveData = Boolean(
      conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g'
    );

    if (reduced || saveData) return;

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        setMotionEnabled(isVisible);
      },
      { threshold: 0.01 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const handleMouseMove = (e) => {
      if (!isVisible) return;
      nextX = e.clientX - window.innerWidth / 2;
      nextY = e.clientY - window.innerHeight / 2;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (orbRef.current) {
          orbRef.current.style.transform = `translate3d(calc(-50% + ${nextX}px), calc(-50% + ${nextY}px), 0)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-canvas)] ${className}`}
    >
      <div
        className="aura-orb-secondary absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in srgb, var(--accent-primary) 10%, transparent), transparent 70%)',
        }}
      />

      {motionEnabled && (
        <div
          ref={orbRef}
          className="aura-orb-primary absolute left-1/2 top-1/2 h-[55vh] w-[55vh] rounded-full transition-transform duration-500 ease-out"
          style={{
            transform: 'translate3d(-50%, -50%, 0)',
            filter: 'blur(90px)',
          }}
        />
      )}
    </div>
  );
}
