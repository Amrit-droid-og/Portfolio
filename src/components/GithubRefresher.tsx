'use client';

import { useEffect } from 'react';
import {
  formatEventLabel,
  formatRelativeTime,
  GITHUB_USER,
  type GithubSnapshot,
} from '@/lib/github-shared';

const CACHE_KEY = 'amrit_github_cache_v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

let inflight: Promise<GithubSnapshot | null> | null = null;

function getGithub(): Promise<GithubSnapshot | null> {
  if (inflight) return inflight;
  inflight = fetch('/api/github')
    .then((r) => (r.ok ? (r.json() as Promise<GithubSnapshot>) : null))
    .catch(() => null)
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

function readFreshCache(): GithubSnapshot | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; data: GithubSnapshot };
    if (!parsed || typeof parsed.savedAt !== 'number' || !parsed.data) return null;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data: GithubSnapshot) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function hasNewerData(snapshot: GithubSnapshot, candidate: GithubSnapshot): boolean {
  if (!candidate || !Array.isArray(candidate.repos)) return false;
  if (snapshot.repos.length === 0 && candidate.repos.length > 0) return true;
  const snapTop = snapshot.repos[0]?.pushed_at ?? '';
  const candTop = candidate.repos[0]?.pushed_at ?? '';
  if (candTop && candTop !== snapTop) return true;
  const snapEv = snapshot.events?.[0]?.created_at ?? '';
  const candEv = candidate.events?.[0]?.created_at ?? '';
  if (candEv && candEv !== snapEv) return true;
  return false;
}

interface GithubRefresherProps {
  snapshot: GithubSnapshot;
  liveData: GithubSnapshot | null;
  onUpdate: (next: GithubSnapshot) => void;
}

export default function GithubRefresher({
  snapshot,
  liveData,
  onUpdate,
}: GithubRefresherProps) {
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let cancelled = false;

    const runSync = async () => {
      const cached = readFreshCache();
      if (cached) {
        if (!cancelled && hasNewerData(snapshot, cached)) {
          onUpdate(cached);
        }
        return;
      }

      const fresh = await getGithub();
      if (!fresh || cancelled) return;
      if (fresh.repos.length > 0 || fresh.profile) {
        writeCache(fresh);
        if (hasNewerData(snapshot, fresh)) {
          onUpdate(fresh);
        }
      }
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(() => void runSync(), { timeout: 3000 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(() => void runSync(), 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [snapshot, onUpdate]);

  if (!liveData) return null;

  const nowMs = liveData.generatedAt ? Date.parse(liveData.generatedAt) : 0;
  const displayRepos = liveData.repos.slice(0, 6);
  const displayEvents = (liveData.events || []).slice(0, 5);
  const latestPush = displayRepos[0]?.pushed_at || liveData.generatedAt;

  return (
    <div className="space-y-10">
      {/* Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-4">
          <span>
            <strong className="text-[var(--text-primary)]">
              {liveData.profile?.public_repos ?? displayRepos.length}
            </strong>{' '}
            Public Repos
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[var(--text-primary)]">
              {liveData.profile?.followers ?? 0}
            </strong>{' '}
            Followers
          </span>
          {latestPush && (
            <>
              <span aria-hidden="true">·</span>
              <span>Latest push {formatRelativeTime(latestPush, nowMs)}</span>
            </>
          )}
        </div>
        <a
          href={liveData.profile?.html_url || `https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent-primary)] hover:underline"
        >
          See all repositories →
        </a>
      </div>

      {/* Repos Grid */}
      {displayRepos.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-primary)]"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {repo.name}
                </h3>
                {repo.language && (
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {repo.language}
                  </span>
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-[var(--text-secondary)]">
                {repo.description || 'Open-source repository on GitHub.'}
              </p>
              <div className="mt-auto flex items-center justify-between pt-4 font-mono text-xs text-[var(--text-muted)]">
                <span>
                  ★ {repo.stargazers_count} · Forks {repo.forks_count}
                </span>
                <span className="text-[var(--accent-primary)]">View on GitHub →</span>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Activity Feed */}
      {displayEvents.length > 0 && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Recent Public Activity
          </h3>
          <ul className="space-y-2.5 text-sm">
            {displayEvents.map((ev, idx) => (
              <li
                key={`${ev.repo.name}-${ev.created_at}-${idx}`}
                className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0"
              >
                <span className="text-[var(--text-secondary)]">
                  <span className="mr-2 font-mono text-xs text-[var(--accent-primary)]">●</span>
                  {formatEventLabel(ev)}
                </span>
                <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                  {formatRelativeTime(ev.created_at, nowMs)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
