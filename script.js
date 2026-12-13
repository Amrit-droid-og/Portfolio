import { initSmoothScroll, initScrollObject } from './smooth-scroll.js';
import { initProfileHud } from './profile-hud.js';
import { createVideoFolderCard } from './video-folder.js';

// Projects pulled from github.com/Amrit-droid-og (descriptions, stacks and links from each repo).
// `githubUrl: ''` hides the source link (used for private repos).
const CB = './projects/contextbridge';
const SS = './projects/skillshelf';
const RL = './projects/relay';
const PROJECTS = [
  {
    id: 'relay',
    featured: true,
    status: 'v1.0 released',
    title: 'Relay',
    tagline: 'Your phone and PC, working as one.',
    oneLiner:
      'A low-latency, end-to-end encrypted companion app that lets an Android phone and a PC share windows, input, clipboard, files and notifications. No account, works offline on your Wi-Fi.',
    description:
      'Relay connects an Android phone to a Linux or Windows PC over the local network. I built the whole stack myself: a Rust daemon and CLI on the PC, a Rust + egui desktop app, and an Android app with a Kotlin UI over a Rust core (JNI). Everything is end-to-end encrypted with pinned-key pairing via QR code; there is no account and no cloud server.',
    sections: [
      ['What it does', [
        'Streams any PC window to the phone as 60 fps hardware-encoded H.264 over WebRTC; on KDE Plasma it captures windows directly, with no permission prompt per window',
        'Controls the PC from the phone: touchpad mode with an on-screen pointer, tap-to-click, keyboard, and a USB/Bluetooth mouse and keyboard plugged into the phone',
        'Shows and controls the phone’s screen from the PC’s desktop app',
        'Clipboard sync both ways, including automatic phone→PC when you copy, with history',
        'File transfer and file browsing in both directions',
        'Phone notifications, battery and incoming calls on the PC; media and volume control; find my phone / find my PC; remote commands; presentation remote',
        'Signed, automatic updates for the PC and Android apps',
      ]],
      ['How it’s built', [
        'Rust workspace: daemon (relayd), CLI, desktop GUI (eframe/egui), protocol (protobuf, versioned with golden test vectors), video pipeline (GStreamer with VA-API/NVENC/QSV)',
        'Transport: WebRTC (str0m) with TLS-pinned pairing; adaptive bitrate tuned for static desktop content; latency measured and logged per change',
        'Android: Kotlin UI, MediaCodec low-latency decoding, Rust core over JNI, accessibility service for remote control, MediaProjection for screen sharing',
        'Linux integration: KWin scripting + zkde_screencast Wayland protocol, uinput, MPRIS, systemd user service; Windows host cross-compiled with llvm-mingw',
        '130+ automated tests; every feature verified on a real phone',
      ]],
      ['Platforms', [
        'Android 10+',
        'Linux (x86_64, tested on KDE Plasma 6 / Wayland)',
        'Windows 10/11 (x86_64, beta)',
      ]],
    ],
    techStack: ['Rust', 'Kotlin', 'Android', 'WebRTC', 'Linux', 'Windows'],
    overlayTech: 'Rust · Kotlin · WebRTC',
    liveUrl: 'https://github.com/Amrit-droid-og/relay-releases/releases/latest',
    liveLabel: 'Download Relay',
    githubUrl: '',
    video: { src: `${RL}/ad.mp4`, poster: `${RL}/poster.webp`, wide: true },
    imageAlt:
      'Relay poster: the app’s name and artwork advertising a companion app that joins an Android phone and a PC',
    images: {
      poster: true,
      cover: `${RL}/poster.webp`,
      coverFallback: `${RL}/poster.png`,
      gallery: [],
    },
    screenshots: [],
  },
  {
    id: 'skillshelf',
    featured: true,
    status: 'v3.1 · free, ₹29 one-time Premium',
    title: 'SkillShelf',
    icon: `${SS}/icon.png`,
    tagline: 'Give any AI a new skill. Tap. Type. Fire.',
    oneLiner:
      'One of my finest creations. I built this Android app to keep your AI “skills” in one library and fire them, with your task, into any AI app.',
    keyPoints: [
      ['Import from GitHub', 'one skill, or a whole repo at once.'],
      ['AI skill maker', 'describe the skill you need and it drafts it, using your own Claude API key.'],
      ['Self-updating', 'new versions arrive from GitHub releases.'],
      ['Free', 'with a one-time ₹29 Premium, no subscription.'],
    ],
    techStack: ['Kotlin', 'Jetpack Compose'],
    liveUrl: 'https://amrit-droid-og.github.io/SkillShelf/',
    githubUrl: 'https://github.com/Amrit-droid-og/SkillShelf',
    ad: { src: `${SS}/ad.mp4`, poster: `${SS}/ad-poster.jpg` },
    galleryLabel: 'See it in action · tap to enlarge',
    screenshots: [
      ['demo.gif', 'Demo', 'Animation of typing a task on the Fire screen', 533, 'demo-still.png'],
      ['library.png', 'Library', 'SkillShelf library listing skills with a lightning button on each', 640],
      ['import.png', 'GitHub import', 'Twenty skills found in a GitHub repository, ticked for import', 640],
      ['fire.png', 'Fire', 'Preview of the prompt built from a task and a summarization skill', 640],
      ['offer.png', 'Premium', 'Table comparing Free and Premium, ₹29 once with no subscription', 764],
    ].map(([file, caption, alt, height, still]) => ({
      png: `${SS}/${file}`,
      still: still && `${SS}/${still}`,
      caption,
      alt,
      width: file === 'demo.gif' ? 300 : 360,
      height,
    })),
  },
  {
    // Featured: renders full width with key points, buttons and a screenshot strip.
    id: 'contextbridge',
    featured: true,
    status: 'v0.3.0 · open source',
    imageAlt:
      'ContextBridge poster: the app logo and the tagline "Hit the AI chat limit? Don’t start over." beside three phone screenshots of the app',
    title: 'ContextBridge',
    tagline: 'Hit the AI chat limit? Don’t start over.',
    oneLiner:
      'An Android app that captures a whole Claude, ChatGPT or DeepSeek conversation and turns it into a handoff prompt, so you can continue in any other AI exactly where you left off.',
    description:
      'An Android app that captures a whole Claude, ChatGPT or DeepSeek conversation and turns it into a handoff prompt, so you can continue in any other AI exactly where you left off. I designed and built it end to end: the app, the capture engine, the release pipeline, the demo video and the project page.',
    keyPoints: [
      ['One tap', 'a floating Capture button scrolls and reads every message for you.'],
      ['A real handoff', 'goal, decisions, current state, next steps and exact details in one prompt.'],
      ['No API key needed', 'let an AI app you already use write the prompt, or bring your own key.'],
      ['Private by design', 'no servers, no account, no tracking; chats stay on the phone.'],
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Android AccessibilityService',
      'Gesture-based scrolling',
      'Paragraph-level stitching',
      'OkHttp',
      'EncryptedSharedPreferences',
      'GitHub Actions CI',
      'MIT license',
    ],
    overlayTech: 'Kotlin · Jetpack Compose · AccessibilityService',
    liveUrl: 'https://amrit-droid-og.github.io/ContextBridge/',
    liveLabel: 'View project',
    downloadUrl: 'https://github.com/Amrit-droid-og/ContextBridge/releases/latest',
    privacyUrl: 'https://github.com/Amrit-droid-og/ContextBridge/blob/main/PRIVACY.md',
    githubUrl: 'https://github.com/Amrit-droid-og/ContextBridge',
    video: { src: `${CB}/demo.mp4`, poster: `${CB}/demo-poster.jpg` },
    images: {
      cover: `${CB}/posters/hero-1920x1080.webp`,
      coverFallback: `${CB}/posters/hero-1920x1080.png`,
      // Desktop puts the poster beside a tall column of text, so a square crop fits better there.
      coverSquare: `${CB}/posters/square-1080x1080.webp`,
      gallery: [],
    },
    screenshots: [
      ['1-setup-guide', 'Setup guide', 'Four guided steps, including turning on the floating capture button'],
      ['2-home', 'Home', 'Show the capture button and find every saved capture'],
      ['3-transcript', 'Transcript', 'The captured chat, with ways to make a handoff prompt'],
      ['4-handoff', 'Handoff prompt', 'Copy or share the prompt, or open it straight in another AI'],
      ['5-settings-byok', 'Settings', 'Optional: bring your own API key, stored encrypted on the phone'],
    ].map(([file, caption, detail]) => ({
      webp: `${CB}/screenshots/${file}.webp`,
      png: `${CB}/screenshots/${file}.png`,
      caption,
      alt: `ContextBridge ${caption.toLowerCase()} screen. ${detail}.`,
    })),
  },
  {
    id: 'mendalto',
    status: 'Startup · live',
    imageAlt: 'Mendalto homepage reading You have the business vision. We build the tech.',
    title: 'Mendalto',
    tagline: 'The technical co-founder for non-tech founders',
    description:
      "Technical co-founder service that turns non-technical founders' ideas into launched MVPs: architecture, design, engineering and launch.",
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Postgres', 'Vercel'],
    liveUrl: 'https://mendalto.vercel.app',
    liveLabel: 'Visit Mendalto',
    githubUrl: '',
    images: {
      cover: './projects/mendalto/cover.webp',
      gallery: [],
    },
  },
  {
    id: 'linkdrop',
    status: 'Live web app',
    imageAlt: 'LinkDrop landing page reading Tame the Group Chat',
    title: 'LinkDrop',
    tagline: 'Group plans and shared expenses on one live link',
    description:
      'Group chats are great for talking and terrible for planning. LinkDrop turns one shared link into a live board for the whole group: automatic expense splitting that works out who owes whom, a real-time itinerary, RSVPs, polls and checklists. No downloads, no mandatory sign-up.',
    techStack: ['React', 'Firebase Firestore', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://linkdrop.web.app',
    githubUrl: '',
    images: {
      cover: './projects/linkdrop/cover.webp',
      gallery: ['./projects/linkdrop/gallery-1.webp', './projects/linkdrop/gallery-2.webp'],
    },
  },
  {
    id: 'civiclens',
    status: 'MVP · open source',
    imageAlt: 'CivicLens live hazard map showing clustered, colour-coded reports',
    title: 'CivicLens',
    tagline: 'One prioritised incident instead of fifty duplicate reports',
    description:
      'Cities get flooded with reports about the same pothole. CivicLens classifies incident photos, merges reports within 50 metres using DBSCAN on real-world distances, scores urgency from 0 to 100 with transparent rules (hazards near schools and hospitals escalate), and routes each incident to the right department with an audit trail.',
    techStack: ['Python', 'Streamlit', 'DBSCAN clustering', 'Computer vision'],
    liveUrl: '',
    githubUrl: 'https://github.com/Amrit-droid-og/CivicLens',
    images: {
      cover: './projects/civiclens/cover.webp',
      gallery: ['./projects/civiclens/gallery-1.webp', './projects/civiclens/gallery-2.webp'],
    },
  },
  {
    id: 'quickdraft',
    status: 'Private project',
    imageAlt: 'QuickDraft landing page reading Design React UIs at Warp Speed',
    title: 'QuickDraft',
    tagline: 'Design MUI interfaces visually, export real React code',
    description:
      'A Canva-like builder for MUI React designers. Drag, drop and customise MUI components with their real props and themes, then export clean, production-ready React code. Built for prototyping dashboards, forms and UI kits fast.',
    techStack: ['React', 'Material UI', 'JavaScript', 'CSS'],
    liveUrl: '',
    githubUrl: '', // private repository
    private: true,
    images: {
      cover: './projects/quickdraft/cover.webp',
      gallery: [],
    },
  },
  {
    id: 'androidctrl',
    status: 'Open source',
    imageAlt: "Illustration of the Android Control app on a phone, asking to approve an AI agent's file edit",
    title: 'Android Control',
    tagline: 'Drive Claude Code, OpenCode and Antigravity from your phone',
    description:
      'Long AI coding sessions keep pausing for approvals while you are away from the desk. AndroidCtrl bridges those desktop sessions to an Android app over a private Tailscale mesh: live terminals, one-tap permission approvals, and tmux-backed sessions that survive disconnects. No cloud relay, no running costs.',
    techStack: ['Kotlin', 'Jetpack Compose', 'TypeScript', 'Fastify', 'Tailscale'],
    liveUrl: '',
    githubUrl: 'https://github.com/Amrit-droid-og/androidctrl',
    images: {
      cover: './projects/androidctrl/cover.webp',
      gallery: [],
    },
  },
  {
    id: 'shikshamitra',
    status: 'Website being rebuilt',
    imageAlt: 'ShikshaMitra website announcing that it is being rebuilt',
    title: 'ShikshaMitra',
    tagline: 'An education startup I founded: “Learn to empower”',
    description:
      'ShikshaMitra is an education startup I founded and built. The site is currently being rebuilt from the ground up on new technology for stability, speed and reliability, so every learner gets an experience that does not break.',
    techStack: ['Startup', 'EdTech', 'Firebase Hosting'],
    liveUrl: 'https://shikshamitra-edu.web.app',
    liveLabel: 'Visit site',
    githubUrl: '',
    images: {
      cover: './projects/shikshamitra/cover.webp',
      gallery: [],
    },
  },
];

const KATAKANA_CHARS = ['ア', 'カ', 'サ', 'タ', 'ナ'];
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The loader, headline scramble and page transition belong to the classic design only.
const isClassic = () => document.documentElement.dataset.design === 'classic';

/* ─── STEP 3: CINEMATIC LOADER ─── */
function runLoader() {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loader-progress');
  if (!loader || !bar) return Promise.resolve();

  if (prefersReducedMotion() || !isClassic()) {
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
// Phrases in the headline that get the accent colour, all treated equally.
const HEADLINE_HIGHLIGHTS = ['build software', 'edit videos', 'found ventures'];

function highlightRanges(text) {
  return HEADLINE_HIGHLIGHTS.map((w) => [text.indexOf(w), text.indexOf(w) + w.length])
    .filter(([a]) => a !== -1)
    .sort((x, y) => x[0] - y[0]);
}

function renderFinalHeadline(heading, targetText) {
  const nodes = [];
  let pos = 0;
  for (const [a, b] of highlightRanges(targetText)) {
    if (a > pos) nodes.push(document.createTextNode(targetText.slice(pos, a)));
    const span = document.createElement('span');
    span.className = 'highlight';
    span.textContent = targetText.slice(a, b);
    nodes.push(span);
    pos = b;
  }
  if (pos < targetText.length) nodes.push(document.createTextNode(targetText.slice(pos)));
  heading.replaceChildren(...nodes);
}

function runHeroScramble() {
  // Only the slogan scrambles; the name above it stays put.
  const heading = document.getElementById('hero-heading-text');
  if (!heading) return;

  const targetText = heading.dataset.text || heading.textContent.trim();
  const ranges = highlightRanges(targetText);
  const rangeOf = (i) => ranges.findIndex(([a, b]) => i >= a && i < b);

  if (prefersReducedMotion() || !isClassic()) {
    renderFinalHeadline(heading, targetText);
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
  let currentRange = -1;

  for (let i = 0; i < totalChars; i += 1) {
    const ch = targetText[i];
    const r = rangeOf(i);

    if (r !== -1 && r !== currentRange) {
      highlightWrap = document.createElement('span');
      highlightWrap.className = 'highlight';
      fragment.appendChild(highlightWrap);
    } else if (r === -1) {
      highlightWrap = null;
    }
    currentRange = r;

    const targetParent = highlightWrap || fragment;

    if (ch === ' ') {
      targetParent.appendChild(document.createTextNode(' '));
      slots.push(null);
    } else {
      const span = document.createElement('span');
      // The real character holds its exact space (invisible) and the scrambled glyph is
      // drawn on top, so the text never re-wraps while it animates: no layout shift.
      span.className = 'scramble-char';
      span.textContent = ch;
      span.dataset.g = KATAKANA_CHARS[i % KATAKANA_CHARS.length];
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
      renderFinalHeadline(heading, targetText);
      heading.style.minHeight = '';
      return;
    }

    const tickStep = Math.floor(elapsed / 55);
    for (let i = 0; i < totalChars; i += 1) {
      const slot = slots[i];
      if (!slot || slot.resolved) continue;

      if (i < resolvedCount) {
        slot.node.className = '';
        delete slot.node.dataset.g;
        slot.resolved = true;
      } else {
        slot.node.dataset.g = KATAKANA_CHARS[(i + tickStep) % KATAKANA_CHARS.length];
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
  const statusEl = document.getElementById('dialog-status');
  const sectionsEl = document.getElementById('dialog-sections');
  const heroVideoEl = document.getElementById('dialog-hero-video');

  if (!grid || !dialog) return;

  const lightbox = initScreenshotLightbox();

  PROJECTS.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';

    if (project.featured) {
      card.classList.add('project-card--featured');
      if (project.images?.poster) card.classList.add('project-card--poster');
      card.innerHTML = featuredCardHTML(project);
      // A card with an inline ad video has no media button and no dialog.
      card.querySelector('.project-card__open')?.addEventListener('click', () => {
        triggerAnimeTransition(() => openProjectDialog(project));
      });
      card.querySelectorAll('.project-card__shot').forEach((btn) => {
        btn.addEventListener('click', () =>
          lightbox?.open(project.screenshots, Number(btn.dataset.index), btn)
        );
      });
      grid.appendChild(card);
      return;
    }

    const techText = project.techStack.join(' · ');
    const links = [
      project.liveUrl &&
        `<a class="project-card__link" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${project.liveLabel || 'Live demo'} ↗<span class="visually-hidden"> for ${project.title}</span></a>`,
      project.githubUrl &&
        `<a class="project-card__link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗<span class="visually-hidden"> repository for ${project.title}</span></a>`,
      project.private && '<span class="project-card__private">Private repo</span>',
    ]
      .filter(Boolean)
      .join('');

    card.innerHTML = `
      <button type="button" class="project-card__open" aria-label="Inspect ${project.title}">
        <div class="project-card__media">
          <img
            src="${project.images.cover}"
            alt="${project.imageAlt || `${project.title} by Amrit Prasad Panda`}"
            width="1200"
            height="750"
            loading="lazy"
            decoding="async"
            class="project-card__img"
          />
          <div class="project-card__overlay" aria-hidden="true">
            <p class="project-card__overlay-title">${project.title}</p>
            <p class="project-card__overlay-tech">${techText}</p>
          </div>
        </div>
      </button>
      <div class="project-card__caption">
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__tagline">${project.tagline}</p>
        <span class="project-card__meta">${techText}</span>
        <span class="project-card__status">${project.status}</span>
        <div class="project-card__links">${links}</div>
      </div>
    `;

    card.querySelector('.project-card__open').addEventListener('click', () => {
      triggerAnimeTransition(() => openProjectDialog(project));
    });
    grid.appendChild(card);
  });

  // 6th card: the interactive "Video Editing" folder.
  grid.appendChild(createVideoFolderCard({ lenis }));

  function openProjectDialog(project) {
    if (heroImgEl) {
      heroImgEl.src = project.images.cover;
      heroImgEl.alt = project.imageAlt || `${project.title} screenshot`;
      heroImgEl.hidden = Boolean(project.video);
    }
    // Projects with a demo video play it in place of the cover. The file is only
    // requested once the dialog opens (preload="none" until a src is set).
    if (heroVideoEl) {
      if (project.video) {
        heroVideoEl.poster = project.video.poster;
        if (heroVideoEl.getAttribute('src') !== project.video.src) heroVideoEl.src = project.video.src;
        heroVideoEl.setAttribute('aria-label', `${project.title} demo video`);
        heroVideoEl.classList.toggle('project-dialog__hero-video--wide', Boolean(project.video.wide));
        heroVideoEl.hidden = false;
        heroVideoEl.closest('.project-dialog__hero')?.classList.add('project-dialog__hero--video');
        if (!prefersReducedMotion()) heroVideoEl.play().catch(() => {});
      } else {
        heroVideoEl.pause();
        heroVideoEl.hidden = true;
        heroVideoEl.closest('.project-dialog__hero')?.classList.remove('project-dialog__hero--video');
      }
    }
    titleEl.textContent = project.title;
    taglineEl.textContent = project.tagline;
    descEl.textContent = project.description;
    if (statusEl) statusEl.textContent = `Status: ${project.status}`;
    sectionsEl?.replaceChildren(
      ...(project.sections || []).flatMap(([heading, items]) => {
        const h = document.createElement('h4');
        h.textContent = heading;
        const list = document.createElement('ul');
        list.append(...items.map((text) => Object.assign(document.createElement('li'), { textContent: text })));
        return [h, list];
      })
    );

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
      liveEl.textContent = `${project.liveLabel || 'Live Demo'} ↗`;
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

  dialog.addEventListener('close', () => {
    heroVideoEl?.pause();
    lenis?.start();
  });
  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
}

/* Featured project card: same parts as the other cards (media button, caption,
   links) plus key points, stack chips, action buttons and a screenshot strip. */
function featuredCardHTML(p) {
  const points = (p.keyPoints || [])
    .map(([lead, text]) => `<li><strong>${lead}:</strong> ${text}</li>`)
    .join('');
  const chips = p.techStack.map((t) => `<span class="stack-chip">${t}</span>`).join('');
  const shots = p.screenshots
    .map(
      (s, i) => `
      <li class="project-card__shot-item">
        <button type="button" class="project-card__shot" data-index="${i}" aria-label="Enlarge screenshot: ${s.caption}">
          <picture>
            ${s.webp ? `<source srcset="${s.webp}" type="image/webp" />` : ''}
            ${s.still ? `<source media="(prefers-reduced-motion: reduce)" srcset="${s.still}" />` : ''}
            <img src="${s.png}" alt="${s.alt}" width="${s.width || 540}" height="${s.height || 1111}" loading="lazy" decoding="async" />
          </picture>
        </button>
        <span class="project-card__shot-caption">${s.caption}</span>
      </li>`
    )
    .join('');

  const media = p.ad
    ? `
    <div class="project-card__ad">
      <video controls playsinline preload="none" poster="${p.ad.poster}" src="${p.ad.src}" aria-label="${p.title} ad video"></video>
    </div>`
    : `
    <button type="button" class="project-card__open" aria-label="Inspect ${p.title} and watch the demo video">
      <div class="project-card__media">
        <picture>
          ${p.images.coverSquare ? `<source media="(min-width: 1100px)" srcset="${p.images.coverSquare}" type="image/webp" />` : ''}
          <source srcset="${p.images.cover}" type="image/webp" />
          <img
            src="${p.images.coverFallback}"
            alt="${p.imageAlt}"
            width="${p.images.poster ? 1080 : 1920}"
            height="${p.images.poster ? 1350 : 1080}"
            loading="lazy"
            decoding="async"
            class="project-card__img"
          />
        </picture>
        <div class="project-card__overlay" aria-hidden="true">
          <p class="project-card__overlay-title">${p.title}</p>
          <p class="project-card__overlay-tech">Watch the demo · ${p.overlayTech}</p>
        </div>
      </div>
    </button>`;

  const button = (href, style, label, hidden) =>
    href && `<a class="dialog-btn dialog-btn--${style}" href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗<span class="visually-hidden"> ${hidden}</span></a>`;
  const actions = p.ad
    ? button(p.githubUrl, 'primary', 'View on GitHub', `for ${p.title}`) +
      button(p.liveUrl, 'secondary', 'Visit website', `for ${p.title}`)
    : button(p.liveUrl, 'primary', p.liveLabel, `page for ${p.title}`) +
      (button(p.downloadUrl, 'secondary', 'Download APK', `of ${p.title}, latest release`) || '') +
      (button(p.githubUrl, 'secondary', 'Source on GitHub', `for ${p.title}`) || '');

  return `
    ${media}
    <div class="project-card__caption">
      <span class="project-card__status">Featured · ${p.status}</span>
      <h3 class="project-card__title">${p.icon ? `<img class="project-card__icon" src="${p.icon}" alt="${p.title} icon" width="48" height="48" /> ` : ''}${p.title}</h3>
      <p class="project-card__tagline project-card__tagline--lead">${p.tagline}</p>
      <p class="project-card__summary">${p.oneLiner}</p>
      ${points ? `<ul class="project-card__points">${points}</ul>` : ''}
      <div class="project-card__chips" aria-label="Tech stack">${chips}</div>
      <div class="project-card__actions">${actions}</div>
      ${p.privacyUrl ? `<div class="project-card__links">
        <a class="project-card__link" href="${p.privacyUrl}" target="_blank" rel="noopener noreferrer">Privacy policy ↗<span class="visually-hidden"> for ${p.title}</span></a>
      </div>` : ''}
    </div>
    ${shots ? `<div class="project-card__gallery">
      <p class="project-card__gallery-label" id="${p.id}-shots-label">${p.galleryLabel || 'Screenshots · tap to enlarge'}</p>
      <ul class="project-card__shots" aria-labelledby="${p.id}-shots-label">${shots}</ul>
    </div>` : ''}
  `;
}

/* Screenshot lightbox: native <dialog> (focus trap + Esc), prev/next buttons and arrow keys. */
function initScreenshotLightbox() {
  const box = document.getElementById('shot-lightbox');
  if (!box) return null;
  const img = document.getElementById('shot-lightbox-img');
  const source = document.getElementById('shot-lightbox-source');
  const title = document.getElementById('shot-lightbox-title');
  const counter = document.getElementById('shot-lightbox-counter');
  const prev = document.getElementById('shot-lightbox-prev');
  const next = document.getElementById('shot-lightbox-next');
  let items = [];
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const s = items[index];
    source.srcset = s.webp || ''; // empty srcset: the browser skips the source
    img.src = s.png;
    img.alt = s.alt;
    title.textContent = s.caption;
    counter.textContent = `${index + 1} / ${items.length}`;
  };

  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  document.getElementById('shot-lightbox-close').addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  box.addEventListener('click', (e) => {
    if (e.target === box) box.close();
  });
  box.addEventListener('close', () => {
    lenis?.start();
    opener?.focus();
  });

  return {
    open(list, i, from) {
      items = list;
      opener = from;
      show(i);
      box.showModal();
      lenis?.stop();
    },
  };
}

/* ─── FEATURE 1: ANIME JAPANESE CHARACTER TRANSITION ─── */
let isTransitioning = false;

function triggerAnimeTransition(onPeak) {
  const overlay = document.getElementById('anime-transition');
  if (!overlay || prefersReducedMotion() || !isClassic()) {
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

/* ─── DESIGN PICKER (styles in designs.css) ─── */
function initDesignPicker() {
  const picker = document.getElementById('design-picker');
  if (!picker) return;
  const root = document.documentElement;
  picker.value = root.dataset.design;
  if (!picker.value) picker.value = root.dataset.design = 'classic'; // unknown saved value
  picker.addEventListener('change', () => {
    root.dataset.design = picker.value;
    try {
      localStorage.setItem('design', picker.value);
    } catch {
      // Storage blocked: the choice lasts until reload.
    }
    window.dispatchEvent(new Event('resize')); // page height changed; refresh cached bounds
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
initDesignPicker();
initProjects();
initImageReveals();
initScrollProgress();
initMobileMenu();
initDiscordCopy();
runLoader().then(() => {
  runHeroScramble();
});
