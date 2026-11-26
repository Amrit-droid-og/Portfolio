# Project Image Assets Guide

All featured project cover and gallery images are served via `next/image` from `public/projects/{slug}/` and referenced in `src/data/projects.json`.

## Required Dimensions & Formats
- **Cover image (`cover.webp`)**: `1200 × 750` px (`16:10` aspect ratio), WebP format, recommended `< 150 KB`.
- **Gallery screenshots (`gallery-1.webp`, `gallery-2.webp`, ...)**: `1600 × 1000` px (`16:10` aspect ratio), WebP format, recommended `< 220 KB`.

## File Inventory

| Project | Folder | Cover (`1200×750`) | Gallery (`1600×1000`) |
|---|---|---|---|
| **BlockCraft** | `public/projects/blockcraft/` | `cover.webp` | `gallery-1.webp`, `gallery-2.webp` |
| **LinkDrop.io** | `public/projects/linkdrop/` | `cover.webp` | `gallery-1.webp`, `gallery-2.webp` |
| **Trust-Browser** | `public/projects/trust-browser/` | `cover.webp` | `gallery-1.webp`, `gallery-2.webp` |
| **Crammer Quest** | `public/projects/crammer-quest/` | `cover.webp` | `gallery-1.webp`, `gallery-2.webp` |
| **CivicLens** | `public/projects/civiclens/` | `cover.webp` | `gallery-1.webp`, `gallery-2.webp` |

## Replacing Placeholders with Real Screenshots
1. Capture clean `16:10` browser or desktop screenshots at high resolution (ideally `1600×1000` or `2400×1500`).
2. Convert and optimize to WebP using `cwebp`, `ffmpeg`, or Squoosh:
   ```bash
   cwebp -q 85 screenshot.png -o public/projects/blockcraft/cover.webp
   ```
3. Overwrite the placeholder file using the **exact same filename** (`cover.webp`, `gallery-1.webp`, `gallery-2.webp`). No code or `projects.json` changes are required unless adding additional gallery images.
4. Keep `width` and `height` ratios consistent (`16:10`) so zero Cumulative Layout Shift (`CLS`) occurs.
