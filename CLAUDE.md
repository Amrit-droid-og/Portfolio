# CLAUDE.md

Personal portfolio of Amrit Prasad Panda. Single-page static site, no framework.

## Stack
- Plain HTML + CSS + vanilla JS (ES modules), bundled by **Vite 8** (only devDependency).
- Fonts are self-hosted from `public/fonts/` (no third-party requests at runtime).
- Hosted on **Netlify** (`amrit-dev.netlify.app`), config in `netlify.toml`. Auto-deploys on push to `feat/vanilla-rebuild`.
- Node 22 (Vite 8 needs >= 20.19).

## Commands
```bash
npm install        # once
npm run dev        # dev server on http://localhost:3000
npm run build      # production build -> dist/  (uses --base=./ so all paths are relative)
npm run preview    # serve dist/ on :3000
```

## Layout
```
index.html          single page: header, hero, about, skills, work, contact, footer; SEO meta + JSON-LD
style.css           all styles; design tokens as CSS custom properties at the top (:root + [data-theme])
script.js           behaviour only: voxel-island canvas, theme toggle, mobile menu, copy buttons
public/             copied verbatim into dist/: favicon, og-image, profile photo, robots.txt,
                    sitemap.xml, resume, fonts/, projects/<id>/{cover,gallery-N}.webp
netlify.toml        build command, publish dir, headers
.github/workflows/  legacy GitHub Pages deploy (runs on push to main only)
```

## Conventions
- **Projects** are static HTML `<article class="project">` blocks in `index.html` (good for SEO and
  no-JS). To add one, copy an article and put images in `public/projects/<id>/`: `cover.webp`
  (1200x750) plus `cover-720.webp` (`vips thumbnail cover.webp cover-720.webp[Q=78,strip] 720`).
- Colours, including the voxel palette, are CSS variables in `style.css`; dark values are defined
  twice (for `prefers-color-scheme` and for `[data-theme='dark']`), so keep both in sync.
- All asset URLs in HTML/JS are relative (`./...`). In CSS, reference `public/` files as `/fonts/...`;
  Vite rewrites them to relative paths at build time.
- Design tokens (colors, spacing, type) are CSS variables; reuse them instead of literal values.
- Every animation must have a `prefers-reduced-motion: reduce` fallback, and content must be
  visible without JS (JS-only UI is gated on the `.js` class set in `<head>`).
- Verify with `npm run build && npm run preview`, then Lighthouse; target 90+ in every category.
- Placeholders that need the owner's real info are marked `TODO(amrit):` in the source.
- Never invent achievements, jobs, metrics, or testimonials in copy.
- Small, focused git commits.
