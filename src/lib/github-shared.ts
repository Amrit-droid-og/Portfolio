import projectsData from '@/data/projects.json';

export interface GithubProfile {
  login: string;
  name: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

export interface GithubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
}

export interface GithubEvent {
  type: string;
  repo: { name: string };
  created_at: string;
  payload: {
    ref: string | null;
    ref_type: string | null;
    size: number;
    tag_name: string | null;
  };
}

export interface GithubSnapshot {
  profile: GithubProfile | null;
  repos: GithubRepo[];
  events: GithubEvent[];
  generatedAt: string | null;
}

export const GITHUB_USER = 'Amrit-droid-og';

const ARCHIVED_NAMES = ['ZertOS', 'whisperhall-3d', 'PromptSkill', 'Mother-day-special', 'ARVR'];
const BLOCKLIST_NAMES = ['Amrit-droid-og', 'Portfolio'];

export function getExcludedRepoNames(): Set<string> {
  const excluded = new Set(
    [...ARCHIVED_NAMES, ...BLOCKLIST_NAMES].map((n) => n.toLowerCase())
  );
  for (const proj of projectsData) {
    if (proj.githubUrl) {
      const slug = proj.githubUrl.replace(/\/+$/, '').split('/').pop();
      if (slug) excluded.add(slug.toLowerCase());
    }
    if (proj.id) excluded.add(proj.id.toLowerCase());
    if (proj.title) excluded.add(proj.title.toLowerCase());
  }
  return excluded;
}

export function formatRelativeTime(isoDate: string | null | undefined, nowMs: number): string {
  if (!isoDate) return '';
  const ts = Date.parse(isoDate);
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 60) return 'just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function formatEventLabel(ev: GithubEvent): string {
  const repoShort = ev.repo?.name?.replace(/^[^/]+\//, '') || 'repository';
  if (ev.type === 'PushEvent') {
    const count = ev.payload?.size || 1;
    return `pushed ${count} commit${count === 1 ? '' : 's'} to ${repoShort}`;
  }
  if (ev.type === 'ReleaseEvent') {
    const tag = ev.payload?.tag_name ? ` (${ev.payload.tag_name})` : '';
    return `released${tag} in ${repoShort}`;
  }
  if (ev.type === 'CreateEvent') {
    const what = ev.payload?.ref_type || 'branch';
    return `created ${what} in ${repoShort}`;
  }
  return `updated ${repoShort}`;
}
