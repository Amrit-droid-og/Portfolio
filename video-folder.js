import { gsap } from 'gsap';
import { videoEditingProjects } from './video-editing.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STACK_QUERY = '(max-width: 767px)'; // below this the fan becomes a vertical stack

const PLAY_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ─── Video source parsing ─────────────────────────────────── */
function resolveVideo(url) {
  if (!url) return { kind: 'none' };
  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) return { kind: 'iframe', src: `https://drive.google.com/file/d/${drive[1]}/preview` };
  if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(url)) return { kind: 'file', src: url };
  return { kind: 'link', src: url };
}

/* ─── Video player modal (native <dialog>) ─────────────────── */
function createVideoModal() {
  const dialog = document.createElement('dialog');
  dialog.className = 'video-modal';
  dialog.setAttribute('aria-labelledby', 'video-modal-title');
  dialog.innerHTML = `
    <div class="video-modal__panel">
      <header class="video-modal__header">
        <div>
          <p class="video-modal__tag"></p>
          <h3 class="video-modal__title" id="video-modal-title"></h3>
        </div>
        <button type="button" class="video-modal__close" aria-label="Close video">✕</button>
      </header>
      <div class="video-modal__stage"></div>
    </div>`;
  document.body.append(dialog);

  const stage = dialog.querySelector('.video-modal__stage');
  dialog.querySelector('.video-modal__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  // Emptying the stage stops playback.
  dialog.addEventListener('close', () => stage.replaceChildren());

  function open(item) {
    const video = resolveVideo(item.videoUrl);
    if (video.kind === 'link') {
      window.open(video.src, '_blank', 'noopener,noreferrer');
      return;
    }

    dialog.querySelector('.video-modal__tag').textContent = item.tag;
    dialog.querySelector('.video-modal__title').textContent = item.title;
    dialog.classList.toggle('is-vertical', Boolean(item.vertical));

    if (video.kind === 'iframe') {
      const iframe = document.createElement('iframe');
      iframe.src = video.src;
      iframe.title = item.title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      stage.replaceChildren(iframe);
    } else if (video.kind === 'file') {
      const el = document.createElement('video');
      el.src = video.src;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.poster = item.thumbnail || '';
      stage.replaceChildren(el);
    } else {
      const empty = document.createElement('div');
      empty.className = 'video-modal__empty';
      empty.innerHTML = `${item.thumbnail ? `<img src="${escapeHtml(item.thumbnail)}" alt="" />` : ''}
        <p>Video coming soon</p>`;
      stage.replaceChildren(empty);
    }
    dialog.showModal();
  }

  return { dialog, open };
}

/* ─── Folder card + fan-out showcase ───────────────────────── */
export function createVideoFolderCard({ lenis } = {}) {
  const items = videoEditingProjects;
  const count = items.length;
  const modal = createVideoModal();

  // Closed folder card (lives in the projects grid)
  const card = document.createElement('article');
  card.className = 'project-card folder-card';
  const peeks = items
    .slice(0, 3)
    .map((it, i) => `<img class="folder__thumb folder__thumb--${i + 1}" src="${escapeHtml(it.thumbnail)}" alt="" width="640" height="360" loading="lazy" decoding="async" />`)
    .join('');
  card.innerHTML = `
    <button type="button" class="folder" aria-expanded="false" aria-controls="video-fan"
      aria-label="Open the video editing folder, ${count} videos">
      <span class="folder__stage" aria-hidden="true">
        <span class="folder__back"></span>
        <span class="folder__peek">${peeks}</span>
        <span class="folder__front">
          <span class="folder__label">Video Editing</span>
          <span class="folder__count">${count} edits</span>
        </span>
      </span>
    </button>
    <div class="project-card__caption">
      <h3 class="project-card__title">Video Editing</h3>
      <p class="project-card__tagline">Edits for creators and founders who are building big things</p>
      <span class="project-card__meta">Short-form · Long-form · Storytelling · Motion graphics</span>
      <div class="project-card__links">
        <a class="project-card__link" href="#contact">For more work, contact me ↗</a>
      </div>
    </div>`;
  const folder = card.querySelector('.folder');

  // Fan-out overlay (appended to <body> so it can cover the page)
  const fan = document.createElement('div');
  fan.className = 'video-fan';
  fan.id = 'video-fan';
  fan.hidden = true;
  fan.setAttribute('role', 'dialog');
  fan.setAttribute('aria-modal', 'true');
  fan.setAttribute('aria-label', 'Video editing work');
  fan.setAttribute('data-lenis-prevent', '');
  fan.innerHTML = `
    <div class="video-fan__backdrop"></div>
    <button type="button" class="video-fan__close" aria-label="Close video folder">✕</button>
    <p class="video-fan__hint">Pick a video. Press Esc or click outside to close.</p>
    <a class="video-fan__more" href="#contact">For more work, contact me <span aria-hidden="true">↗</span></a>
    <ul class="video-fan__list">
      ${items
        .map(
          (it, i) => `
        <li class="video-fan__item">
          <button type="button" class="video-card" data-index="${i}"
            aria-label="Play ${escapeHtml(it.title)} (${escapeHtml(it.tag)})">
            <span class="video-card__inner">
              <span class="video-card__thumb">
                <img src="${escapeHtml(it.thumbnail)}" alt="" width="640" height="360" loading="lazy" decoding="async" />
                <span class="video-card__play">${PLAY_ICON}</span>
              </span>
              <span class="video-card__text">
                <span class="video-card__tag">${escapeHtml(it.tag)}</span>
                <span class="video-card__title">${escapeHtml(it.title)}</span>
              </span>
            </span>
          </button>
        </li>`
        )
        .join('')}
    </ul>`;
  document.body.append(fan);

  const backdrop = fan.querySelector('.video-fan__backdrop');
  const closeBtn = fan.querySelector('.video-fan__close');
  const hint = fan.querySelector('.video-fan__hint');
  const moreLink = fan.querySelector('.video-fan__more');
  const fanItems = [...fan.querySelectorAll('.video-fan__item')];
  const cardButtons = [...fan.querySelectorAll('.video-card')];

  let tl = null;
  let isOpen = false;
  let rotations = [];

  /* Place cards: a curved Dock-style arc on wide screens, a vertical stack on phones. */
  function layout() {
    const stacked = window.matchMedia(STACK_QUERY).matches;
    fan.classList.toggle('is-stacked', stacked);
    gsap.set(fanItems, { clearProps: 'transform,left,top,zIndex' });
    rotations = fanItems.map(() => 0);
    if (stacked) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = Math.min(240, Math.max(180, vw * 0.17));
    fanItems.forEach((el) => (el.style.width = `${cardW}px`));
    const cardH = fanItems[0]?.offsetHeight || 200;
    const mid = (count - 1) / 2;
    const spacing = Math.min(cardW * 1.06, (vw - 80 - cardW) / Math.max(count - 1, 1));

    fanItems.forEach((el, i) => {
      const t = i - mid;
      el.style.left = `${vw / 2 + t * spacing - cardW / 2}px`;
      el.style.top = `${vh / 2 - cardH / 2 + t * t * 14}px`;
      el.style.zIndex = String(Math.round(10 - Math.abs(t) * 2));
      rotations[i] = t * 4;
    });
  }

  function buildTimeline() {
    tl?.kill();
    layout();

    // FLIP: start every card at the folder's centre, end at its laid-out spot.
    const f = folder.getBoundingClientRect();
    const fx = f.left + f.width / 2;
    const fy = f.top + f.height / 2;
    const deltas = fanItems.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: fx - (r.left + r.width / 2), y: fy - (r.top + r.height / 2) };
    });

    tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        fan.hidden = true;
      },
    });
    tl.fromTo(backdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, 0)
      .fromTo(
        fanItems,
        { x: (i) => deltas[i].x, y: (i) => deltas[i].y, scale: 0.22, rotation: 0, autoAlpha: 0 },
        {
          x: 0,
          y: 0,
          scale: 1,
          rotation: (i) => rotations[i],
          autoAlpha: 1,
          duration: 0.65,
          ease: 'back.out(1.3)',
          stagger: { each: 0.06, from: 'center' },
        },
        0.05
      )
      .fromTo([closeBtn, hint, moreLink], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 0.35);
  }

  function lockScroll(lock) {
    if (lenis) lock ? lenis.stop() : lenis.start();
    document.documentElement.classList.toggle('video-fan-open', lock);
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    fan.hidden = false;
    fan.scrollTop = 0;
    lockScroll(true);
    card.classList.add('is-open');
    folder.setAttribute('aria-expanded', 'true');
    buildTimeline();
    if (reducedMotion()) tl.progress(1);
    else tl.timeScale(1).play(0);
    requestAnimationFrame(() => cardButtons[0]?.focus({ preventScroll: true }));
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    card.classList.remove('is-open');
    folder.setAttribute('aria-expanded', 'false');
    lockScroll(false);
    if (reducedMotion()) {
      tl.progress(0);
      fan.hidden = true;
    } else {
      tl.timeScale(1.5).reverse();
    }
    folder.focus({ preventScroll: true });
  }

  folder.addEventListener('click', () => (isOpen ? close() : open()));

  fan.addEventListener('click', (e) => {
    const btn = e.target.closest('.video-card');
    if (btn) {
      modal.open(items[Number(btn.dataset.index)]);
      return;
    }
    // Anything that isn't a card (backdrop, gaps, the ✕) collapses the fan.
    // The "contact me" link also closes it, then the page scrolls to #contact.
    close();
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen || modal.dialog.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      // Keep keyboard focus inside the open fan.
      const focusables = [closeBtn, ...cardButtons, moreLink];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Re-layout if the window changes size while the fan is open.
  let resizeRaf = 0;
  window.addEventListener(
    'resize',
    () => {
      if (!isOpen) return;
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        buildTimeline();
        tl.progress(1);
      });
    },
    { passive: true }
  );

  return card;
}
