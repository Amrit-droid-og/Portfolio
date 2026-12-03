import { gsap } from 'gsap';

/* ════════════════════════════════════════════════════════════════════
   EDIT YOUR DETAILS HERE. These show up as callout cards on your photo.
   ════════════════════════════════════════════════════════════════════ */
export const PROFILE_DETAILS = {
  name: 'Amrit Prasad Panda',
  age: '[Your age]',
  experience: '[X] years building software',
  role: 'Developer · Video Editor · Founder',
  location: 'Odisha, India',
};

/*
 * Where each callout points. `anchor` is the dot on the photo and `cardY` is the
 * card's vertical centre, both as fractions of the photo (0 = top/left, 1 = bottom/right).
 */
const CALLOUTS = [
  { key: 'name', label: 'Name', side: 'left', anchor: { x: 0.45, y: 0.16 }, cardY: 0.1 },
  { key: 'age', label: 'Age', side: 'right', anchor: { x: 0.64, y: 0.37 }, cardY: 0.22 },
  { key: 'experience', label: 'Experience', side: 'left', anchor: { x: 0.2, y: 0.72 }, cardY: 0.52 },
  { key: 'location', label: 'Based in', side: 'right', anchor: { x: 0.86, y: 0.55 }, cardY: 0.5 },
  { key: 'role', label: 'Role', side: 'right', anchor: { x: 0.5, y: 0.86 }, cardY: 0.8 },
];

const SVG_NS = 'http://www.w3.org/2000/svg';
const VIEWPORT_MARGIN = 12; // cards never come closer than this to the screen edge
const MOBILE = '(max-width: 767px)';

export function initProfileHud() {
  const frame = document.querySelector('.signature__portrait .portrait-frame');
  if (!frame) return;

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ── DOM: wrap the photo frame so the overlay can extend past it ──
  const hud = document.createElement('div');
  hud.className = 'hud';
  frame.replaceWith(hud);
  hud.append(frame);

  frame.tabIndex = 0;
  frame.setAttribute('role', 'button');
  frame.setAttribute('aria-expanded', 'false');
  frame.setAttribute('aria-controls', 'hud-cards');
  frame.setAttribute('aria-label', `Show details about ${PROFILE_DETAILS.name}`);

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.classList.add('hud__lines');
  svg.setAttribute('aria-hidden', 'true');
  hud.append(svg);

  const list = document.createElement('ul');
  list.className = 'hud__cards';
  list.id = 'hud-cards';
  hud.append(list);

  const hint = document.createElement('span');
  hint.className = 'hud__hint';
  hint.setAttribute('aria-hidden', 'true');
  hud.append(hint);

  const items = CALLOUTS.map((c) => {
    const card = document.createElement('li');
    card.className = `hud__card hud__card--${c.side}`;
    const label = document.createElement('span');
    label.className = 'hud__label';
    label.textContent = c.label;
    const value = document.createElement('span');
    value.className = 'hud__value';
    value.textContent = PROFILE_DETAILS[c.key] ?? '';
    card.append(label, value);
    list.append(card);

    const line = document.createElementNS(SVG_NS, 'polyline');
    line.classList.add('hud__line');
    const ring = document.createElementNS(SVG_NS, 'circle');
    ring.classList.add('hud__ring');
    ring.setAttribute('r', '4');
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.classList.add('hud__dot');
    dot.setAttribute('r', '4');
    svg.append(line, ring, dot);

    return { ...c, card, line, dot, ring };
  });

  // ── Layout: place dots, cards and leader lines for the current size ──
  function layout() {
    const W = frame.offsetWidth;
    const H = frame.offsetHeight;
    const rect = hud.getBoundingClientRect();
    const mobile = window.matchMedia(MOBILE).matches;

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);

    // Horizontal room available, in the hud's own coordinates.
    const minX = Math.max(-rect.left + VIEWPORT_MARGIN, mobile ? 8 : -Infinity);
    const maxX = Math.min(window.innerWidth - rect.left - VIEWPORT_MARGIN, mobile ? W - 8 : Infinity);

    for (const it of items) {
      const cw = it.card.offsetWidth;
      const ch = it.card.offsetHeight;
      const ax = it.anchor.x * W;
      const ay = it.anchor.y * H;

      // Desktop: cards sit mostly outside the photo. Mobile: tucked inside its edges.
      const overlap = mobile ? cw : 36;
      let left = it.side === 'left' ? overlap - cw : W - overlap;
      left = Math.min(Math.max(left, minX), maxX - cw);
      let top = Math.min(Math.max(it.cardY * H - ch / 2, 4), H - ch - 4);

      // Never let a card cover its own dot: move it above or below instead.
      const pad = 12;
      const coversDot = ax > left - pad && ax < left + cw + pad && ay > top - pad && ay < top + ch + pad;
      if (coversDot) top = ay - pad - ch >= 4 ? ay - pad - ch : Math.min(ay + pad, H - ch - 4);

      it.card.style.left = `${left}px`;
      it.card.style.top = `${top}px`;

      // Leader line: dot -> angled segment -> horizontal run into the near edge of the card.
      const edgeX = Math.abs(ax - left) < Math.abs(ax - (left + cw)) ? left : left + cw;
      const endY = top + ch / 2;
      const dx = edgeX - ax;
      const dy = endY - ay;
      const elbowX = ax + Math.sign(dx) * Math.min(Math.abs(dy), Math.abs(dx) * 0.7);
      const points = [[ax, ay], [elbowX, endY], [edgeX, endY]];
      it.line.setAttribute('points', points.map((p) => p.join(',')).join(' '));

      for (const c of [it.dot, it.ring]) {
        c.setAttribute('cx', ax);
        c.setAttribute('cy', ay);
      }
    }
  }

  // ── Timeline: dots pop, lines draw, cards slide in ──
  let tl;
  let open = false;
  let hovering = false;
  let pinned = false;

  function buildTimeline() {
    tl?.kill();
    layout();

    const lines = items.map((it) => it.line);
    lines.forEach((l) => {
      const len = l.getTotalLength();
      l.style.strokeDasharray = `${len}`;
      l.style.strokeDashoffset = `${len}`;
    });

    tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    tl.fromTo(
      items.map((it) => it.dot),
      { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' },
      { scale: 1, autoAlpha: 1, duration: 0.35, stagger: 0.06, ease: 'back.out(3)' }
    )
      .to(lines, { strokeDashoffset: 0, duration: 0.5, stagger: 0.06, ease: 'power2.inOut' }, '-=0.15')
      .fromTo(
        items.map((it) => it.card),
        { autoAlpha: 0, x: (i) => (items[i].side === 'left' ? -14 : 14) },
        { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.07 },
        '-=0.3'
      );

    tl.progress(open ? 1 : 0);
  }

  function setOpen(next) {
    open = next;
    hud.classList.toggle('is-open', open);
    hud.classList.toggle('is-pinned', pinned);
    frame.setAttribute('aria-expanded', String(open));
    hint.textContent = pinned
      ? `${canHover ? 'Click' : 'Tap'} to close`
      : canHover
        ? 'Hover for details, click to pin'
        : 'Tap for details';

    if (reduced()) tl.progress(open ? 1 : 0);
    else if (open) tl.timeScale(1).play();
    else tl.timeScale(1.4).reverse();
  }

  const sync = () => setOpen(pinned || hovering);

  hud.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    canHover = true; // a mouse is in use, so word the hint for clicking
    hovering = true;
    sync();
  });
  hud.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovering = false;
    sync();
  });
  frame.addEventListener('click', () => {
    // Touch: a tap toggles. Mouse: a click pins it open (or unpins).
    pinned = !pinned;
    sync();
  });
  frame.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pinned = !pinned;
      sync();
    } else if (e.key === 'Escape' && pinned) {
      pinned = false;
      sync();
    }
  });

  // Rebuild when the photo resizes (rotation, breakpoint changes, image load).
  let raf = 0;
  const rebuild = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(buildTimeline);
  };
  new ResizeObserver(rebuild).observe(frame);
  window.addEventListener('resize', rebuild, { passive: true });

  buildTimeline();
  setOpen(false);
}
