# SEO guide: amrit-dev.netlify.app

The official website of **Amrit Prasad Panda** is **https://amrit-dev.netlify.app/**.
Every canonical URL, sitemap entry, social tag and structured-data `@id` uses that exact origin.

## What is set up

| Piece | Where | Notes |
|---|---|---|
| Title, description, canonical, robots | `index.html` `<head>` | Canonical is `https://amrit-dev.netlify.app/` |
| Open Graph + Twitter/X cards | `index.html` | Preview image: `public/og-image.png` (1200×630) |
| Structured data (JSON-LD) | `index.html`, `<script type="application/ld+json">` | `Person`, `WebSite`, `ProfilePage`, `ItemList` of projects |
| Favicon + Apple touch icon | `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | |
| robots.txt | `public/robots.txt` | Allows everything, points to the sitemap |
| sitemap.xml | `public/sitemap.xml` | One URL (the site is a single page; `#work`, `#about` are sections, not pages) |
| Security + cache headers | `netlify.toml` | No tracking, no third-party scripts |
| Blog drafts (unpublished) | `content/blog-drafts/` | Templates for you to write; not built or indexed |

### Keeping it accurate
- **Changed the page?** Update `<lastmod>` in `public/sitemap.xml` and `dateModified` in the
  JSON-LD `ProfilePage` block to today's date.
- **New public profile (LinkedIn, YouTube…)?** Add its URL to `sameAs` in the `Person` JSON-LD,
  and only if the profile is really yours and links back here.
- **New project?** Add it to `PROJECTS` in `script.js` *and* to the `ItemList` in the JSON-LD.
- Structured data must always match what's visible on the page.

## Google Search Console (you have to do this, in your own Google account)

Search Console is free: https://search.google.com/search-console/

1. **Add the property.** Click *Add property* → choose **URL prefix** (not *Domain*; you can't
   verify a domain you don't own) → enter `https://amrit-dev.netlify.app/` → *Continue*.
2. **Verify ownership.** Pick **HTML tag**. Google shows a tag like
   `<meta name="google-site-verification" content="XXXX" />`. Send that line to Claude (or paste
   it into `index.html` inside `<head>`), deploy, then click **Verify**. The tag must stay on the site.
3. **Submit the sitemap.** Left menu → *Sitemaps* → enter `sitemap.xml` → *Submit*.
   Status should become *Success* within a few days.
4. **Inspect the homepage.** Paste `https://amrit-dev.netlify.app/` in the search bar at the top
   (*URL inspection*). Click **Test live URL** to see how Google renders it.
5. **Request indexing.** On the same screen click **Request indexing**. Do this once; repeating it
   does not speed things up. Do it again only after big changes.
6. **Watch for problems.** *Indexing → Pages* lists pages that couldn't be indexed and why.
   *Enhancements* shows structured-data issues if Google detects any.
7. **Monitor performance.** *Performance → Search results* shows clicks, impressions, average
   position and click-through rate. It takes a few days of data to appear.
8. **See which searches find you.** In *Performance*, open the **Queries** tab. Check whether
   "amrit prasad panda" appears and how its position changes over weeks.

Also free: **Bing Webmaster Tools** (https://www.bing.com/webmasters) can import your Search
Console property in one click, which covers Bing, DuckDuckGo and Yahoo.

Expect days to weeks before the site appears for your name. No setup can guarantee a ranking or a
knowledge panel; consistent, genuine references to the site are what help over time.

## The old GitHub Pages address

`https://amrit-droid-og.github.io/Portfolio/` no longer serves a second copy of the site. The Pages
workflow (`.github/workflows/deploy.yml`) publishes a small redirect page
(`.github/pages-redirect/`) that sends visitors, and Google, straight to
`https://amrit-dev.netlify.app/`, keeping any `#section` in the link. It also carries a canonical tag
and `noindex`, so Google drops the old address and keeps only the Netlify one. The repository and
its code are unchanged. To serve the full site there again, delete that one workflow step.

## Making your other profiles point here

Use the same name, photo and one-line description everywhere, and link back to
`https://amrit-dev.netlify.app/`.

**GitHub (https://github.com/Amrit-droid-og)**: currently the profile has no name, bio, website or
location set, and the profile README links to the GitHub Pages copy and describes you as a
"Creative Technologist & Full-Stack Engineer… WebGL, Three.js".
- Settings → Public profile: **Name** `Amrit Prasad Panda`, **Bio** e.g. "Student developer, AI
  enthusiast and video editor from Odisha, India", **URL** `https://amrit-dev.netlify.app`,
  **Location** `Odisha, India`.
- Profile README: change the portfolio links to `https://amrit-dev.netlify.app/` and update the
  headline to match the website.
- On each public repo, set the *Website* field (About → ⚙) to its live demo, or to the portfolio.

**Instagram (amritsan.cv, amrit_crazy_vinez)**: put `https://amrit-dev.netlify.app` in the bio link
and use your full name in the *Name* field.

**LinkedIn / YouTube** (only if you have or create them yourself): full name, same description,
website link to the portfolio. Then add the profile URL to `sameAs` in the JSON-LD.

**ShikshaMitra's site**: when it's rebuilt, a "Founded by Amrit Prasad Panda" link to the portfolio
is a genuine, relevant backlink.

## Long-term strategy (free, no shortcuts)

1. **Publish real writing.** Finish one blog draft at a time from `content/blog-drafts/`. A few
   genuine, detailed posts about your own projects do more than many short ones.
2. **Write good READMEs.** Each public repo's README should name you as the author and link to the
   portfolio. Repos with clear READMEs get found and shared.
3. **Ship and list projects.** Every new public project is a new reason for people (and Google) to
   reach the site. Add it to the site the same week.
4. **Stay consistent.** Same name, same photo, same description on every profile.
5. **Check Search Console monthly.** Look at Queries and Pages; fix anything flagged.
6. **Avoid** paid backlinks, link exchanges, keyword stuffing and AI-generated filler. They can
   get a site demoted.
