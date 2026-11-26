'use client';

import { useEffect, useRef, useState } from 'react';
import { useCursor } from '../context/CursorContext';

export default function CustomCursor() {
  const { cursorVariant } = useCursor();
  const isHovering = cursorVariant === 'hover' || cursorVariant === 'text';
  const [isVisible, setIsVisible] = useState(false);
  const dotRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    let nextX = -100;
    let nextY = -100;

    const updateMousePosition = (e) => {
      nextX = e.clientX;
      nextY = e.clientY;
      setIsVisible(true);
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%)`;
        }
      });
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden mix-blend-difference transition-opacity duration-200 [@media(hover:hover)]:block"
      style={{ opacity: isVisible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="absolute left-0 top-0 rounded-full bg-white transition-[width,height,opacity,filter] duration-150 ease-out"
        style={{
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
          width: isHovering ? 56 : 14,
          height: isHovering ? 56 : 14,
          filter: isHovering ? 'blur(4px)' : 'blur(0px)',
          opacity: isHovering ? 0.8 : 1,
        }}
      />
    </div>
  );
}
