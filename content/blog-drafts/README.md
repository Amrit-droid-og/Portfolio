# Blog drafts (not published)

These are **templates for you to fill in with your own real experiences**. Nothing in this
folder is built or deployed, so Google never sees an empty or half-written post.

## When a post is ready to publish
1. Write it fully in your own words (aim for 600+ words of real detail: what you tried,
   what broke, what you learned, code or screenshots).
2. Ask Claude to turn it into a page at `blog/<slug>/index.html` using the site's styles,
   add it to `vite.config.js` build inputs, link it from the homepage, and add its URL to
   `public/sitemap.xml` with today's date.
3. Each post gets its own `<title>`, meta description, canonical URL
   (`https://amrit-dev.netlify.app/blog/<slug>/`) and `BlogPosting` JSON-LD with
   `author` pointing to `https://amrit-dev.netlify.app/#person`.

Never publish a draft that still contains `TODO` lines.
