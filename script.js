// Verified portfolio project dataset
const PROJECTS = [
  {
    id: 'blockcraft',
    title: 'BlockCraft',
    tagline: 'High-Performance WebGL 3D Voxel Sandbox & Minecraft Clone',
    description:
      'Lightweight browser-based 3D voxel sandbox engine built with Three.js and modern JavaScript. Executes real-time chunk meshing, AABB physics, procedural texture synthesis, and multithreaded terrain computation at 60 FPS.',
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
    tagline: 'Collaborative Event & Group Planning Platform',
    description:
      'Single-link event cards ("Drops") combining automated expense splitting, live collaborative itineraries, guest lists & RSVPs, group polls, and markdown notes — all synced in real time via Firebase Firestore.',
    techStack: ['React 18', 'Firebase Firestore', 'Firebase Hosting', 'Tailwind CSS', 'Vite 5'],
    liveUrl: 'https://linkdrop.web.app',
    githubUrl: 'https://github.com/Amrit-droid-og/LinkDrop',
    images: {
      cover: './projects/linkdrop/cover.webp',
      gallery: ['./projects/linkdrop/gallery-1.webp', './projects/linkdrop/gallery-2.webp'],
    },
  },
  {
    id: 'trust-browser',
    title: 'Trust-Browser',
    tagline: 'Privacy-First Open-Source Chromium Browser',
    description:
      'Open-source Chromium-based desktop browser built for privacy. Blocks trackers, removes telemetry, and puts you in full control of your data.',
    techStack: ['Electron', 'Chromium', 'JavaScript', 'Node.js'],
    liveUrl: '',
    githubUrl: 'https://github.com/Amrit-droid-og/Trust-Browser',
    images: {
      cover: './projects/trust-browser/cover.webp',
      gallery: ['./projects/trust-browser/gallery-1.webp', './projects/trust-browser/gallery-2.webp'],
    },
  },
  {
    id: 'crammer-quest',
    title: 'Crammer Quest',
    tagline: 'Gamified CBSE Study Platform & AI Knowledge Battles',
    description:
      'Gamified CBSE study application featuring custom AI-generated study quests, multiplayer Boss Raids, interactive Feynman-technique chat, and a micro-learning quiz feed.',
    techStack: ['React', 'Vite', 'JavaScript', 'Firebase (Functions)'],
    liveUrl: '',
    githubUrl: 'https://github.com/Amrit-droid-og/CramAQuest',
    images: {
      cover: './projects/crammer-quest/cover.webp',
      gallery: ['./projects/crammer-quest/gallery-1.webp', './projects/crammer-quest/gallery-2.webp'],
    },
  },
  {
    id: 'civiclens',
    title: 'CivicLens',
    tagline: 'Municipal Incident Reporting & Spatial Deduplication Pipeline',
    description:
      'Python pipeline for municipal incident reporting with DBSCAN-based spatial deduplication and urgency triage.',
    techStack: ['Python'],
    liveUrl: '',
    githubUrl: 'https://github.com/Amrit-droid-og/CivicLens',
    images: {
      cover: './projects/civiclens/cover.webp',
      gallery: ['./projects/civiclens/gallery-1.webp', './projects/civiclens/gallery-2.webp'],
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

/* ─── STEP 4: HERO JAPANESE KATAKANA SCRAMBLE (Zero CLS) ─── */
function runHeroScramble() {
  const heading = document.getElementById('hero-heading');
  if (!heading) return;

  const targetText = heading.dataset.text || heading.textContent.trim();
  if (prefersReducedMotion()) {
    heading.textContent = targetText;
    return;
  }

  // Lock initial box height before swapping into monospace glyphs so CLS stays 0
  heading.style.minHeight = `${heading.offsetHeight}px`;

  const duration = 1500;
  const startTime = performance.now();
  const totalChars = targetText.length;

  function renderFrame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const resolvedCount = Math.floor(progress * totalChars);

    if (progress >= 1) {
      heading.textContent = targetText;
      heading.style.minHeight = '';
      return;
    }

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < totalChars; i += 1) {
      const ch = targetText[i];
      if (ch === ' ') {
        fragment.appendChild(document.createTextNode(' '));
      } else if (i < resolvedCount) {
        fragment.appendChild(document.createTextNode(ch));
      } else {
        const span = document.createElement('span');
        span.className = 'scramble-char';
        span.textContent = KATAKANA_CHARS[(i + Math.floor(elapsed / 55)) % KATAKANA_CHARS.length];
        fragment.appendChild(span);
      }
    }

    heading.replaceChildren(fragment);
    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
}

/* ─── STEP 5: ASYMMETRIC PROJECTS & NATIVE <dialog> ─── */
function initProjects() {
  const grid = document.getElementById('projects-grid');
  const dialog = document.getElementById('project-dialog');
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
    card.dataset.cursor = 'expand';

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

    card.addEventListener('click', () => openProjectDialog(project));
    grid.appendChild(card);
  });

  function openProjectDialog(project) {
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
  }

  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
}

/* ─── STEP 7: CUSTOM MAGNETIC CURSOR ─── */
function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  const isTouchOrSmall =
    window.matchMedia('(hover: none), (pointer: coarse), (max-width: 768px)').matches;
  if (isTouchOrSmall || prefersReducedMotion()) return;

  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let rafId = 0;

  function tick() {
    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    cursor.style.setProperty('--cx', `${currentX.toFixed(1)}px`);
    cursor.style.setProperty('--cy', `${currentY.toFixed(1)}px`);
    if (!cursor.classList.contains('is-active')) {
      cursor.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) scale(1)`;
    } else {
      cursor.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) scale(3.4)`;
    }
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener(
    'mousemove',
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!cursor.classList.contains('is-visible')) {
        currentX = targetX;
        currentY = targetY;
        cursor.classList.add('is-visible');
        rafId = requestAnimationFrame(tick);
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, [data-cursor="expand"]');
    cursor.classList.toggle('is-active', Boolean(interactive));
  });
}

/* ─── BOOTSTRAP ─── */
document.getElementById('footer-year').textContent = String(new Date().getFullYear());
initProjects();
initCustomCursor();
runLoader().then(() => {
  runHeroScramble();
});
