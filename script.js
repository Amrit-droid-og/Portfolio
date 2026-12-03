import { initSmoothScroll, initScrollObject } from './smooth-scroll.js';
import { initProfileHud } from './profile-hud.js';

// Verified portfolio project dataset
const PROJECTS = [
  {
    id: 'blockcraft',
    title: 'BlockCraft',
    tagline: 'Proving a browser can handle a real 3D sandbox',
    description:
      'I wanted anyone with a laptop — even on Linux or low-end school hardware — to jump into a Minecraft-style world with zero downloads or installs. I built a custom voxel engine that splits the heavy math off the main thread so exploring endless terrain stays smooth for anyone with a link.',
    techStack: ['Three.js', 'WebGL', 'Web Workers', 'Vite'],
    liveUrl: '',
    githubUrl: 'https://github.com/Amrit-droid-og/BlockCraft',
    images: {
      cover: './projects/blockcraft/cover.webp',
      gallery: ['./projects/blockcraft/gallery-1.webp', './projects/blockcraft/gallery-2.webp'],
    },
  },
  {
    id: 'linkdrop',
    title: 'LinkDrop.io',
    tagline: 'Fixing messy group trip planning with one shared link',
    description:
      'Friend groups always hit the same wall when planning trips: buried polls, forgotten expenses, and five different apps. I built LinkDrop so anyone can spin up one shared page where the whole crew can split bills, vote on plans, and stay aligned without even creating an account.',
    techStack: ['React 18', 'Firebase Firestore', 'Firebase Hosting', 'Tailwind CSS', 'Vite 5'],
    liveUrl: 'https://linkdrop.web.app',
    githubUrl: 'https://github.com/Amrit-droid-og/LinkDrop',
    images: {
      cover: './projects/linkdrop/cover.webp',
      gallery: ['./projects/linkdrop/gallery-1.webp', './projects/linkdrop/gallery-2.webp'],
    },
  },
  {
    id: 'whisperhall-3d',
    title: 'WhisperHall 3D',
    tagline: 'An interactive 3D virtual library right in your browser',
    description:
      'I wanted online reading and quiet study spaces to feel warm and spatial instead of like another flat web page. WhisperHall 3D lets you walk through a 3D reading hall, browse interactive bookshelves, and pick up real books with friends.',
    techStack: ['Three.js', 'WebGL', 'JavaScript', 'GitHub Pages'],
    liveUrl: 'https://amrit-droid-og.github.io/whisperhall-3d/',
    githubUrl: 'https://github.com/Amrit-droid-og/whisperhall-3d',
    images: {
      cover: './projects/whisperhall-3d/cover.webp',
      gallery: ['./projects/whisperhall-3d/gallery-1.webp'],
    },
  },
  {
    id: 'fixzit',
    title: 'Fixzit',
    tagline: 'Turning strong ideas into working ventures',
    description:
      'Good ideas often stall because founders cannot find the right mix of engineering, design, and launch strategy. Fixzit scopes, builds, and ships full product ventures under clear, fixed packages with full IP handover.',
    techStack: ['Product Strategy', 'UI/UX', 'Web Engineering', 'GitHub Pages'],
    liveUrl: 'https://amrit-droid-og.github.io/Fixzit-official/',
    githubUrl: 'https://github.com/Amrit-droid-og/Fixzit-official',
    images: {
      cover: './projects/fixzit/cover.webp',
      gallery: ['./projects/fixzit/gallery-1.webp', './projects/fixzit/gallery-2.webp'],
    },
  },
  {
    id: 'arvr',
    title: 'Night VR Forest',
    tagline: 'An atmospheric WebVR forest experience built with A-Frame',
    description:
      'An interactive night-time VR road and forest scene that runs directly in desktop and mobile browsers without any app store download — built to explore spatial storytelling and lighting in WebXR.',
    techStack: ['A-Frame', 'WebXR', '3D Graphics', 'GitHub Pages'],
    liveUrl: 'https://amrit-droid-og.github.io/ARVR/',
    githubUrl: 'https://github.com/Amrit-droid-og/ARVR',
    images: {
      cover: './projects/arvr/cover.webp',
      gallery: ['./projects/arvr/gallery-1.webp'],
    },
  },
];

const KATAKANA_CHARS = ['ア', 'カ', 'サ', 'タ', 'ナ'];
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── STEP 3: CINEMATIC LOADER ─── */
function runLoader() {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loader-progress');
  if (!loader || !bar) return Promise.resolve();

  if (prefersReducedMotion()) {
    bar.style.transform = 'scaleX(1)';
    loader.classList.add('is-hidden');
    loader.setAttribute('aria-hidden', 'true');
    return Promise.resolve();
  }

  requestAnimationFrame(() => {
    bar.style.transform = 'scaleX(1)';
  });

  const windowLoad =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

  const minDelay = new Promise((resolve) => setTimeout(resolve, 1500));

  return Promise.all([windowLoad, minDelay]).then(() => {
    loader.classList.add('is-hidden');
    loader.setAttribute('aria-hidden', 'true');
  });
}

/* ─── STEP 4: HERO JAPANESE KATAKANA SCRAMBLE (Zero CLS + Highlight Preserved) ─── */
function renderFinalHeadline(heading, targetText, highlightWord) {
  const start = targetText.indexOf(highlightWord);
  if (start === -1) {
    heading.textContent = targetText;
    return;
  }
  const before = document.createTextNode(targetText.slice(0, start));
  const span = document.createElement('span');
  span.className = 'highlight';
  span.textContent = highlightWord;
  const after = document.createTextNode(targetText.slice(start + highlightWord.length));
  heading.replaceChildren(before, span, after);
}

function runHeroScramble() {
  const heading = document.getElementById('hero-heading');
  if (!heading) return;

  const targetText = heading.dataset.text || heading.textContent.trim();
  const highlightWord = 'shape strategies';
  const hiStart = targetText.indexOf(highlightWord);
  const hiEnd = hiStart === -1 ? -1 : hiStart + highlightWord.length;

  if (prefersReducedMotion()) {
    renderFinalHeadline(heading, targetText, highlightWord);
    return;
  }

  // Lock initial box height before swapping into monospace glyphs so CLS stays 0
  heading.style.minHeight = `${heading.offsetHeight}px`;

  const duration = 1500;
  const startTime = performance.now();
  const totalChars = targetText.length;

  // Pre-build character slots once so rAF only mutates textContent (zero DOM rebuilds)
  const slots = [];
  const fragment = document.createDocumentFragment();
  let highlightWrap = null;

  for (let i = 0; i < totalChars; i += 1) {
    const ch = targetText[i];
    const inHighlight = hiStart !== -1 && i >= hiStart && i < hiEnd;

    if (inHighlight && !highlightWrap) {
      highlightWrap = document.createElement('span');
      highlightWrap.className = 'highlight';
      fragment.appendChild(highlightWrap);
    } else if (!inHighlight) {
      highlightWrap = null;
    }

    const targetParent = highlightWrap || fragment;

    if (ch === ' ') {
      targetParent.appendChild(document.createTextNode(' '));
      slots.push(null);
    } else {
      const span = document.createElement('span');
      span.className = 'scramble-char';
      span.textContent = KATAKANA_CHARS[i % KATAKANA_CHARS.length];
      targetParent.appendChild(span);
      slots.push({ node: span, target: ch, resolved: false });
    }
  }

  heading.replaceChildren(fragment);

  function renderFrame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const resolvedCount = Math.floor(progress * totalChars);

    if (progress >= 1) {
      renderFinalHeadline(heading, targetText, highlightWord);
      heading.style.minHeight = '';
      return;
    }

    const tickStep = Math.floor(elapsed / 55);
    for (let i = 0; i < totalChars; i += 1) {
      const slot = slots[i];
      if (!slot || slot.resolved) continue;

      if (i < resolvedCount) {
        slot.node.className = '';
        slot.node.textContent = slot.target;
        slot.resolved = true;
      } else {
        slot.node.textContent = KATAKANA_CHARS[(i + tickStep) % KATAKANA_CHARS.length];
      }
    }

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
}

/* ─── STEP 5: ASYMMETRIC PROJECTS & NATIVE <dialog> ─── */
function initProjects() {
  const grid = document.getElementById('projects-grid');
  const dialog = document.getElementById('project-dialog');
  const dialogBody = document.getElementById('dialog-body');
  const heroImgEl = document.getElementById('dialog-hero-img');
  const closeBtn = document.getElementById('dialog-close');
  const titleEl = document.getElementById('dialog-title');
  const taglineEl = document.getElementById('dialog-tagline');
  const descEl = document.getElementById('dialog-description');
  const stackEl = document.getElementById('dialog-stack');
  const galleryEl = document.getElementById('dialog-gallery');
  const sourceEl = document.getElementById('dialog-source');
  const liveEl = document.getElementById('dialog-live');

  if (!grid || !dialog) return;

  // Option A: 1 (full) -> 2 & 3 (50/50) -> 4 (full) -> 5 (full)
  const fullIndices = new Set([0, 3, 4]);

  PROJECTS.forEach((project, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `project-card${fullIndices.has(idx) ? ' project-card--full' : ''}`;
    card.setAttribute('aria-label', `Inspect ${project.title}`);

    const techText = project.techStack.join(' · ');

    card.innerHTML = `
      <div class="project-card__media">
        <img
          src="${project.images.cover}"
          alt="${project.title} screenshot"
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
          class="project-card__img"
        />
        <div class="project-card__overlay" aria-hidden="true">
          <h3 class="project-card__overlay-title">${project.title}</h3>
          <p class="project-card__overlay-tech">${techText}</p>
        </div>
      </div>
      <div class="project-card__caption">
        <h3 class="project-card__title">${project.title}</h3>
        <span class="project-card__meta">${techText}</span>
      </div>
    `;

    card.addEventListener('click', () => {
      triggerAnimeTransition(() => openProjectDialog(project));
    });
    grid.appendChild(card);
  });

  function openProjectDialog(project) {
    if (heroImgEl) {
      heroImgEl.src = project.images.cover;
      heroImgEl.alt = `${project.title} screenshot`;
    }
    titleEl.textContent = project.title;
    taglineEl.textContent = project.tagline;
    descEl.textContent = project.description;

    stackEl.replaceChildren(
      ...project.techStack.map((tech) => {
        const chip = document.createElement('span');
        chip.className = 'stack-chip';
        chip.textContent = tech;
        return chip;
      })
    );

    const galleryImages = project.images.gallery.slice(0, 2);
    galleryEl.replaceChildren(
      ...galleryImages.map((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `${project.title} gallery preview ${i + 1}`;
        img.width = 1200;
        img.height = 750;
        img.loading = 'lazy';
        img.decoding = 'async';
        return img;
      })
    );

    if (project.githubUrl) {
      sourceEl.href = project.githubUrl;
      sourceEl.hidden = false;
    } else {
      sourceEl.hidden = true;
    }

    if (project.liveUrl) {
      liveEl.href = project.liveUrl;
      liveEl.hidden = false;
    } else {
      liveEl.hidden = true;
    }

    dialog.showModal();
    lenis?.stop();
    if (dialogBody) {
      dialogBody.scrollTop = 0;
    }
  }

  dialog.addEventListener('close', () => lenis?.start());
  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
}

/* ─── FEATURE 1: ANIME JAPANESE CHARACTER TRANSITION ─── */
let isTransitioning = false;

function triggerAnimeTransition(onPeak) {
  const overlay = document.getElementById('anime-transition');
  if (!overlay || prefersReducedMotion()) {
    onPeak();
    return;
  }
  if (isTransitioning) return;
  isTransitioning = true;

  overlay.classList.remove('is-leaving', 'is-entering');
  void overlay.offsetWidth;
  overlay.classList.add('is-entering');

  setTimeout(() => {
    onPeak();
    overlay.classList.add('is-leaving');
    setTimeout(() => {
      overlay.classList.remove('is-entering', 'is-leaving');
      isTransitioning = false;
    }, 300);
  }, 400);
}

/* ─── FEATURE 3: CLIP-PATH IMAGE REVEALS ON SCROLL ─── */
function initImageReveals() {
  const cards = document.querySelectorAll('.project-card');
  if (!cards.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  cards.forEach((card) => observer.observe(card));
}

/* ─── FEATURE 4: SCROLL PROGRESS BAR (Cached Layout Bounds) ─── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  let maxScroll = 0;
  let rafScheduled = false;

  function cacheBounds() {
    maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function update() {
    rafScheduled = false;
    const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  function onScroll() {
    if (rafScheduled) return;
    rafScheduled = true;
    requestAnimationFrame(update);
  }

  cacheBounds();
  update();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    cacheBounds();
    onScroll();
  }, { passive: true });
  window.addEventListener('load', () => {
    cacheBounds();
    update();
  }, { once: true });
}

/* ─── TASK 4: EDITORIAL MOBILE NAVIGATION MENU ─── */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('mobile-nav');
  if (!toggleBtn || !nav) return;

  const links = Array.from(nav.querySelectorAll('.mobile-nav__link'));
  let isOpen = false;

  function openMenu() {
    isOpen = true;
    nav.classList.add('is-open');
    toggleBtn.classList.add('is-open');
    nav.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (links[0]) {
      requestAnimationFrame(() => links[0].focus());
    }
  }

  function closeMenu({ restoreFocus = true } = {}) {
    if (!isOpen) return;
    isOpen = false;
    nav.classList.remove('is-open');
    toggleBtn.classList.remove('is-open');
    nav.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) {
      toggleBtn.focus();
    }
  }

  function toggleMenu() {
    if (isOpen) {
      closeMenu({ restoreFocus: true });
    } else {
      openMenu();
    }
  }

  toggleBtn.addEventListener('click', toggleMenu);

  links.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu({ restoreFocus: false });
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu({ restoreFocus: true });
      return;
    }

    if (e.key === 'Tab') {
      const focusables = [toggleBtn, ...links];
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
}

/* ─── TASK 3: DISCORD ID CLIPBOARD COPY ─── */
function initDiscordCopy() {
  const btn = document.getElementById('discord-copy-btn');
  const textEl = document.getElementById('discord-copy-text');
  if (!btn || !textEl) return;

  const originalText = 'amrit_crazy_vinez';
  let resetTimer = 0;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(originalText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = originalText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    textEl.textContent = 'Copied to clipboard!';
    btn.classList.add('is-copied');
    clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      textEl.textContent = originalText;
      btn.classList.remove('is-copied');
    }, 2000);
  });
}

/* ─── BOOTSTRAP ─── */
const lenis = initSmoothScroll();
initScrollObject();
initProfileHud();
document.getElementById('footer-year').textContent = String(new Date().getFullYear());
initProjects();
initImageReveals();
initScrollProgress();
initMobileMenu();
initDiscordCopy();
runLoader().then(() => {
  runHeroScramble();
});
