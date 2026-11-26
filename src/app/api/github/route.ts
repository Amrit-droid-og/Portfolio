import { NextResponse } from 'next/server';
import snapshotFallback from '@/data/github-snapshot.json';
import {
  GITHUB_USER,
  getExcludedRepoNames,
  type GithubEvent,
  type GithubProfile,
  type GithubRepo,
  type GithubSnapshot,
} from '@/lib/github-shared';

export const runtime = 'nodejs';

const CACHE_MAX_AGE = 3600;
const STALE_WHILE_REVALIDATE = 86400;
const MAX_EVENTS = 10;
const ALLOWED_EVENT_TYPES = new Set(['PushEvent', 'CreateEvent', 'ReleaseEvent']);

const CACHE_HEADERS = {
  'Cache-Control': `public, s-maxage=${CACHE_MAX_AGE}, stale-while-revalidate=${STALE_WHILE_REVALIDATE}`,
};

async function fetchGithubJson<T>(url: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'amrit-portfolio-api',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(url, {
    headers,
    next: { revalidate: CACHE_MAX_AGE },
  });

  if (!res.ok) {
    throw new Error(`GitHub HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function GET() {
  try {
    const excluded = getExcludedRepoNames();

    const [reposRaw, profileRaw, eventsRaw] = await Promise.all([
      fetchGithubJson<Array<Record<string, unknown>>>(
        `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`
      ),
      fetchGithubJson<Record<string, unknown>>(
        `https://api.github.com/users/${GITHUB_USER}`
      ).catch(() => null),
      fetchGithubJson<Array<Record<string, unknown>>>(
        `https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`
      ).catch(() => []),
    ]);

    const repos: GithubRepo[] = Array.isArray(reposRaw)
      ? reposRaw
          .filter(
            (r) =>
              r &&
              !r.fork &&
              !r.archived &&
              !excluded.has(String(r.name ?? '').toLowerCase())
          )
          .map((r) => ({
            name: String(r.name ?? ''),
            full_name: String(r.full_name ?? ''),
            description: (r.description as string | null) ?? null,
            html_url: String(r.html_url ?? ''),
            homepage: (r.homepage as string | null) || null,
            language: (r.language as string | null) ?? null,
            topics: Array.isArray(r.topics) ? (r.topics as string[]) : [],
            stargazers_count: Number(r.stargazers_count ?? 0),
            forks_count: Number(r.forks_count ?? 0),
            pushed_at: String(r.pushed_at ?? ''),
            updated_at: String(r.updated_at ?? ''),
          }))
      : [];

    const profile: GithubProfile | null = profileRaw
      ? {
          login: String(profileRaw.login ?? GITHUB_USER),
          name: String(profileRaw.name ?? profileRaw.login ?? GITHUB_USER),
          bio: (profileRaw.bio as string | null) ?? null,
          public_repos: Number(profileRaw.public_repos ?? 0),
          followers: Number(profileRaw.followers ?? 0),
          following: Number(profileRaw.following ?? 0),
          avatar_url: String(profileRaw.avatar_url ?? ''),
          html_url: String(profileRaw.html_url ?? `https://github.com/${GITHUB_USER}`),
        }
      : null;

    const events: GithubEvent[] = Array.isArray(eventsRaw)
      ? eventsRaw
          .filter((ev) => ev && ALLOWED_EVENT_TYPES.has(String(ev.type ?? '')))
          .slice(0, MAX_EVENTS)
          .map((ev) => {
            const payload = (ev.payload as Record<string, unknown>) || {};
            const release = (payload.release as Record<string, unknown>) || {};
            const commits = Array.isArray(payload.commits) ? payload.commits : [];
            const repoObj = (ev.repo as Record<string, unknown>) || {};
            return {
              type: String(ev.type ?? ''),
              repo: { name: String(repoObj.name ?? '') },
              created_at: String(ev.created_at ?? ''),
              payload: {
                ref: (payload.ref as string | null) ?? null,
                ref_type: (payload.ref_type as string | null) ?? null,
                size: Number(payload.size ?? commits.length ?? 0),
                tag_name: (release.tag_name as string | null) ?? null,
              },
            };
          })
      : [];

    const body: GithubSnapshot = {
      profile,
      repos,
      events,
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json(body, { status: 200, headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json(snapshotFallback as GithubSnapshot, {
      status: 200,
      headers: CACHE_HEADERS,
    });
  }
}
