import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
 * Returns the Lenis instance, or null when the visitor prefers reduced motion (native scroll).
 */
export function initSmoothScroll() {
  let lenis = null;

  if (!reducedMotion()) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)), // lenis.dev default feel
      smoothWheel: true,
      syncTouch: false, // phones keep their native momentum scrolling
      wheelMultiplier: 1,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Route in-page #anchor links through Lenis (or native scroll as a fallback).
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    const target = id === '#' || id === '#top' ? 0 : document.querySelector(id);
    if (target === null) return;

    e.preventDefault();
    const headerOffset = -(document.querySelector('.site-header')?.offsetHeight ?? 0);

    if (lenis) {
      lenis.scrollTo(target, { offset: target === 0 ? 0 : headerOffset, duration: 1.4 });
    } else {
      const top = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY + headerOffset;
      window.scrollTo({ top, behavior: 'auto' });
    }
    history.replaceState(null, '', id);
  });

  return lenis;
}

/**
 * A wireframe cube in a fixed, non-interactive layer that travels across the page
 * on a scrubbed, multi-step timeline (reverses exactly when scrolling back up).
 */
export function initScrollObject() {
  const layer = document.createElement('div');
  layer.className = 'scroll-object';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `
    <div class="scroll-object__glow"></div>
    <svg class="scroll-object__svg" viewBox="-100 -100 200 200" fill="none">
      <g class="scroll-object__outer">
        <polygon points="0,-86 74.5,-43 74.5,43 0,86 -74.5,43 -74.5,-43" />
        <polyline points="-74.5,-43 0,0 74.5,-43" />
        <line x1="0" y1="0" x2="0" y2="86" />
        <polyline class="is-hidden-edge" points="-74.5,43 0,0 74.5,43" />
        <line class="is-hidden-edge" x1="0" y1="-86" x2="0" y2="0" />
      </g>
      <g class="scroll-object__inner">
        <polygon points="0,-40 34.6,-20 34.6,20 0,40 -34.6,20 -34.6,-20" />
        <circle r="5" />
      </g>
    </svg>`;
  document.body.prepend(layer);

  if (reducedMotion()) return; // static, hidden via CSS

  const inner = layer.querySelector('.scroll-object__inner');
  const vw = (n) => () => (window.innerWidth * n) / 100;
  const vh = (n) => () => (window.innerHeight * n) / 100;

  // Start: in the open space on the right of the hero.
  gsap.set(layer, { xPercent: -50, yPercent: -50, x: vw(86), y: vh(42), rotation: 0, scale: 1, opacity: 0.85 });

  const tl = gsap.timeline({
    defaults: { duration: 1 },
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  // Different eases on x and y bend each leg into a curve rather than a straight line.
  tl
    // Hero -> Work: swoop down to the left
    .to(layer, { x: vw(6), ease: 'sine.inOut' }, 0)
    .to(layer, { y: vh(58), ease: 'power2.in' }, 0)
    .to(layer, { rotation: 140, scale: 0.75, ease: 'none' }, 0)
    .to(inner, { rotation: -200, ease: 'none' }, 0)

    // Work -> About: arc back up and across to the right, growing
    .to(layer, { x: vw(78), ease: 'power1.inOut' }, 1)
    .to(layer, { y: vh(24), ease: 'sine.out' }, 1)
    .to(layer, { rotation: 290, scale: 1.2, ease: 'none' }, 1)
    .to(inner, { rotation: -420, ease: 'none' }, 1)

    // About -> Contact: dive diagonally to the lower left
    .to(layer, { x: vw(18), ease: 'sine.in' }, 2)
    .to(layer, { y: vh(68), ease: 'power1.out' }, 2)
    .to(layer, { rotation: 420, scale: 0.9, ease: 'none' }, 2)
    .to(inner, { rotation: -560, ease: 'none' }, 2)

    // Contact -> footer: settle centre-right and fade back
    .to(layer, { x: vw(58), y: vh(44), rotation: 540, scale: 0.65, opacity: 0.4, ease: 'sine.inOut' }, 3)
    .to(inner, { rotation: -720, ease: 'none' }, 3);

  // Content (project images, fonts) changes page height after load.
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
