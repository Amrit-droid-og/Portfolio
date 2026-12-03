const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;

/* ─── Theme toggle ─────────────────────────────────────────── */
function currentTheme() {
  if (root.dataset.theme) return root.dataset.theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initTheme(onChange) {
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  const sync = () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', `Switch to ${next} theme`);
  };

  btn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: theme just won't persist */
    }
    sync();
    onChange();
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    sync();
    onChange();
  });
  sync();
}

/* ─── Mobile menu ──────────────────────────────────────────── */
function initMenu() {
  const btn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  };

  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      btn.focus();
    }
  });
}

/* ─── Copy-to-clipboard buttons ────────────────────────────── */
function initCopyButtons() {
  const status = document.getElementById('copy-status');

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const original = btn.innerHTML;
    let timer = 0;

    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        window.prompt('Copy this:', value);
        return;
      }
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      if (status) status.textContent = `${btn.dataset.copyLabel || 'Text'} copied to clipboard.`;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.innerHTML = original;
        btn.classList.remove('is-copied');
      }, 1800);
    });
  });
}

/* ─── Voxel island (Canvas 2D, isometric) ──────────────────── */
function buildIsland() {
  const N = 9;
  const c = (N - 1) / 2;
  const blocks = [];
  const add = (x, y, z, type) => blocks.push({ x, y, z, type });

  for (let x = 0; x < N; x += 1) {
    for (let y = 0; y < N; y += 1) {
      const d = Math.hypot(x - c, y - c);
      if (d > 4.4) continue;
      if (d > 3.5) {
        add(x, y, 0, 'water');
        continue;
      }
      // Deterministic "terrain": a hill in the middle, a few bumps.
      let h = 1;
      if (d < 2.4) h += 1;
      if (d < 1.2) h += 1;
      if ((x * 7 + y * 3) % 5 === 0 && d < 3) h += 1;
      for (let z = 0; z < h; z += 1) {
        const top = z === h - 1;
        let type = 'dirt';
        if (top) type = d > 2.9 && h === 1 ? 'sand' : 'grass';
        if (!top && z === 0 && d > 2.6) type = 'stone';
        add(x, y, z, type);
      }
    }
  }

  // A tree on the hill.
  const tx = 3;
  const ty = 5;
  const base = blocks.filter((b) => b.x === tx && b.y === ty).length;
  add(tx, ty, base, 'wood');
  add(tx, ty, base + 1, 'wood');
  for (let dx = -1; dx <= 1; dx += 1) {
    for (let dy = -1; dy <= 1; dy += 1) {
      add(tx + dx, ty + dy, base + 2, 'leaf');
    }
  }
  add(tx, ty, base + 3, 'leaf');

  // Painter's order: back to front, bottom to top.
  blocks.sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z || a.x - b.x);
  return { blocks, N };
}

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 - amount))));
  return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

function readPalette() {
  const s = getComputedStyle(root);
  const get = (name) => s.getPropertyValue(name).trim() || '#888888';
  const types = ['grass', 'dirt', 'sand', 'water', 'wood', 'leaf', 'stone'];
  const palette = {};
  types.forEach((t) => {
    const base = get(`--vox-${t}`);
    palette[t] = { top: shade(base, -0.08), left: shade(base, 0.18), right: shade(base, 0.34) };
  });
  // Grass blocks have dirt sides, like the real thing.
  palette.grass.left = palette.dirt.left;
  palette.grass.right = palette.dirt.right;
  return palette;
}

function initVoxel() {
  const canvas = document.querySelector('.voxel');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const { blocks, N } = buildIsland();

  let palette = readPalette();
  let width = 0;
  let height = 0;
  let tile = 0;
  let originX = 0;
  let originY = 0;
  let startTime = 0;
  let rafId = 0;
  let hoverCell = null;

  blocks.forEach((b) => {
    b.delay = (b.x + b.y) * 45 + b.z * 60;
    b.lift = 0;
  });
  const introLength = Math.max(...blocks.map((b) => b.delay)) + 600;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    tile = Math.min(width / (N - 0.6), height / 6.6);
    originX = width / 2;
    originY = height / 2 - tile * 1.45;
  }

  const project = (x, y, z) => [
    originX + (x - y) * (tile / 2),
    originY + (x + y) * (tile / 4) - z * (tile / 2),
  ];

  function drawCube(b, yOffset, alpha) {
    const colors = palette[b.type];
    const water = b.type === 'water';
    const hgt = water ? 0.7 : 1;
    const [cx, cy] = project(b.x, b.y, b.z + hgt);
    const top = cy + yOffset;
    const hw = tile / 2;
    const hh = tile / 4;
    const side = (tile / 2) * hgt;

    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)';
    // top face
    ctx.fillStyle = colors.top;
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx + hw, top + hh);
    ctx.lineTo(cx, top + hh * 2);
    ctx.lineTo(cx - hw, top + hh);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // left face
    ctx.fillStyle = colors.left;
    ctx.beginPath();
    ctx.moveTo(cx - hw, top + hh);
    ctx.lineTo(cx, top + hh * 2);
    ctx.lineTo(cx, top + hh * 2 + side);
    ctx.lineTo(cx - hw, top + hh + side);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // right face
    ctx.fillStyle = colors.right;
    ctx.beginPath();
    ctx.moveTo(cx + hw, top + hh);
    ctx.lineTo(cx, top + hh * 2);
    ctx.lineTo(cx, top + hh * 2 + side);
    ctx.lineTo(cx + hw, top + hh + side);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  const easeOutBack = (t) => {
    const c1 = 1.4;
    return 1 + (c1 + 1) * (t - 1) ** 3 + c1 * (t - 1) ** 2;
  };

  function frame() {
    rafId = 0;
    if (!width) return;
    const elapsed = reducedMotion.matches ? Infinity : performance.now() - startTime;
    let busy = elapsed < introLength;

    ctx.clearRect(0, 0, width, height);
    for (const b of blocks) {
      const t = Math.min(Math.max((elapsed - b.delay) / 600, 0), 1);
      if (t <= 0) continue;
      const drop = (1 - easeOutBack(t)) * tile * 2.2;

      const target = hoverCell && hoverCell.x === b.x && hoverCell.y === b.y && b.type !== 'water' ? 1 : 0;
      b.lift += (target - b.lift) * 0.22;
      if (Math.abs(target - b.lift) > 0.01) busy = true;
      else b.lift = target;

      drawCube(b, drop - b.lift * tile * 0.35, Math.min(t * 2.5, 1));
    }

    if (busy) rafId = requestAnimationFrame(frame);
  }

  function schedule() {
    if (!rafId) rafId = requestAnimationFrame(frame);
  }

  function cellAt(px, py) {
    // Inverse projection onto the ground plane, nudged up to roughly the island surface.
    const sx = (px - originX) / (tile / 2);
    const sy = (py - originY + tile * 0.75) / (tile / 4);
    const x = Math.floor((sx + sy) / 2);
    const y = Math.floor((sy - sx) / 2);
    if (x < 0 || y < 0 || x >= N || y >= N) return null;
    return { x, y };
  }

  canvas.addEventListener('pointermove', (e) => {
    if (reducedMotion.matches || e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    const next = cellAt(e.clientX - rect.left, e.clientY - rect.top);
    if (next?.x !== hoverCell?.x || next?.y !== hoverCell?.y) {
      hoverCell = next;
      schedule();
    }
  });
  canvas.addEventListener('pointerleave', () => {
    hoverCell = null;
    schedule();
  });

  new ResizeObserver(() => {
    resize();
    schedule();
  }).observe(canvas);

  resize();
  startTime = performance.now();
  schedule();
  // If animation frames are throttled (background tab, slow device), still finish the intro.
  window.setTimeout(() => frame(), introLength + 50);

  return () => {
    palette = readPalette();
    schedule();
  };
}

/* ─── Boot ─────────────────────────────────────────────────── */
document.getElementById('year').textContent = String(new Date().getFullYear());
const repaintIsland = initVoxel();
initTheme(repaintIsland);
initMenu();
initCopyButtons();
