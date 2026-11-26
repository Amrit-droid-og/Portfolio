import snapshotRaw from '@/data/github-snapshot.json';
import GithubIslandHost from '@/components/GithubIslandHost';
import {
  formatEventLabel,
  formatRelativeTime,
  GITHUB_USER,
  type GithubSnapshot,
} from '@/lib/github-shared';

export default function LatestFromGithub() {
  const snapshot = snapshotRaw as GithubSnapshot;
  const nowMs = snapshot.generatedAt ? Date.parse(snapshot.generatedAt) : 0;
  const displayRepos = (snapshot.repos || []).slice(0, 6);
  const displayEvents = (snapshot.events || []).slice(0, 5);
  const latestPush = displayRepos[0]?.pushed_at || snapshot.generatedAt;

  return (
    <section
      id="github"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            04 / Open Source
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Latest from GitHub
          </h2>
          <div className="h-px flex-1 bg-[var(--border-subtle)]" />
        </div>

        <GithubIslandHost snapshot={snapshot}>
          {displayRepos.length === 0 && !snapshot.profile ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              Loading from GitHub…
            </div>
          ) : (
            <div className="space-y-10">
              {/* Profile Stats Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">
                <div className="flex flex-wrap items-center gap-4">
                  <span>
                    <strong className="text-[var(--text-primary)]">
                      {snapshot.profile?.public_repos ?? displayRepos.length}
                    </strong>{' '}
                    Public Repos
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[var(--text-primary)]">
                      {snapshot.profile?.followers ?? 0}
                    </strong>{' '}
                    Followers
                  </span>
                  {latestPush && nowMs > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Latest push {formatRelativeTime(latestPush, nowMs)}</span>
                    </>
                  )}
                </div>
                <a
                  href={snapshot.profile?.html_url || `https://github.com/${GITHUB_USER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[var(--accent-primary)] hover:underline"
                >
                  See all repositories →
                </a>
              </div>

              {/* Non-Curated Repos Grid */}
              {displayRepos.length > 0 ? (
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
                        <span className="text-[var(--accent-primary)]">
                          View on GitHub →
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-6 text-sm text-[var(--text-secondary)]">
                  All active repositories are showcased in Selected Work and Archive above.
                </div>
              )}

              {/* Activity Feed */}
              {displayEvents.length > 0 && nowMs > 0 && (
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
                          <span
                            className="mr-2 font-mono text-xs text-[var(--accent-primary)]"
                            aria-hidden="true"
                          >
                            ●
                          </span>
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
          )}
        </GithubIslandHost>
      </div>
    </section>
  );
}
