import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const SNAPSHOT_PATH = path.join(ROOT, 'src', 'data', 'github-snapshot.json');
const PROJECTS_PATH = path.join(ROOT, 'src', 'data', 'projects.json');

const GITHUB_USER = 'Amrit-droid-og';

const ARCHIVED_REPOS = [
  'ZertOS',
  'whisperhall-3d',
  'PromptSkill',
  'Mother-day-special',
  'ARVR',
];

const BLOCKLIST_REPOS = ['Amrit-droid-og', 'Portfolio'];

const STUB_SNAPSHOT = {
  profile: null,
  repos: [],
  events: [],
  generatedAt: null,
};

const allowFail = process.argv.includes('--allow-fail');

function loadExcludedRepoNames() {
  const excluded = new Set(
    [...ARCHIVED_REPOS, ...BLOCKLIST_REPOS].map((n) => n.toLowerCase())
  );

  try {
    if (fs.existsSync(PROJECTS_PATH)) {
      const projects = JSON.parse(fs.readFileSync(PROJECTS_PATH, 'utf8'));
      for (const proj of projects) {
        if (proj.githubUrl) {
          const slug = proj.githubUrl.replace(/\/+$/, '').split('/').pop();
          if (slug) excluded.add(slug.toLowerCase());
        }
        if (proj.id) excluded.add(String(proj.id).toLowerCase());
        if (proj.title) excluded.add(String(proj.title).toLowerCase());
      }
    }
  } catch {
    // Ignore parse errors, fall back to static lists
  }

  return excluded;
}

async function fetchJson(url) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'amrit-portfolio-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status} for ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

function ensureStubIfMissing() {
  if (!fs.existsSync(SNAPSHOT_PATH)) {
    fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(STUB_SNAPSHOT, null, 2) + '\n', 'utf8');
  }
}

async function main() {
  const excludedNames = loadExcludedRepoNames();

  try {
    const [reposRaw, profileRaw, eventsRaw] = await Promise.all([
      fetchJson(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`),
      fetchJson(`https://api.github.com/users/${GITHUB_USER}`).catch(() => null),
      fetchJson(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`).catch(
        () => []
      ),
    ]);

    const filteredRepos = Array.isArray(reposRaw)
      ? reposRaw
          .filter(
            (r) =>
              r &&
              !r.fork &&
              !r.archived &&
              !excludedNames.has(String(r.name).toLowerCase())
          )
          .map((r) => ({
            name: r.name,
            full_name: r.full_name,
            description: r.description ?? null,
            html_url: r.html_url,
            homepage: r.homepage || null,
            language: r.language ?? null,
            topics: Array.isArray(r.topics) ? r.topics : [],
            stargazers_count: r.stargazers_count ?? 0,
            forks_count: r.forks_count ?? 0,
            pushed_at: r.pushed_at,
            updated_at: r.updated_at,
          }))
      : [];

    const profile = profileRaw
      ? {
          login: profileRaw.login,
          name: profileRaw.name ?? profileRaw.login,
          bio: profileRaw.bio ?? null,
          public_repos: profileRaw.public_repos ?? 0,
          followers: profileRaw.followers ?? 0,
          following: profileRaw.following ?? 0,
          avatar_url: profileRaw.avatar_url,
          html_url: profileRaw.html_url,
        }
      : null;

    const allowedTypes = new Set(['PushEvent', 'CreateEvent', 'ReleaseEvent']);
    const events = Array.isArray(eventsRaw)
      ? eventsRaw
          .filter((ev) => ev && allowedTypes.has(ev.type))
          .slice(0, 10)
          .map((ev) => ({
            type: ev.type,
            repo: { name: ev.repo?.name ?? '' },
            created_at: ev.created_at,
            payload: {
              ref: ev.payload?.ref ?? null,
              ref_type: ev.payload?.ref_type ?? null,
              size: ev.payload?.size ?? (Array.isArray(ev.payload?.commits) ? ev.payload.commits.length : 0),
              tag_name: ev.payload?.release?.tag_name ?? null,
            },
          }))
      : [];

    const snapshot = {
      profile,
      repos: filteredRepos,
      events,
      generatedAt: new Date().toISOString(),
    };

    fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
    console.log(
      `[sync-github] Synced ${filteredRepos.length} non-curated repos and ${events.length} events.`
    );
  } catch (err) {
    const hadSnapshot = fs.existsSync(SNAPSHOT_PATH);
    ensureStubIfMissing();
    if (allowFail || !hadSnapshot) {
      console.warn(
        `[sync-github] Offline or rate-limited (${err.message}). Preserving ${
          hadSnapshot ? 'existing snapshot' : 'stub snapshot'
        }.`
      );
      process.exit(0);
    } else {
      console.warn(
        `[sync-github] Sync failed (${err.message}); preserving existing snapshot.`
      );
      process.exit(0);
    }
  }
}

main();
