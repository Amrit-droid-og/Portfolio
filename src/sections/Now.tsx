import snapshotRaw from '@/data/github-snapshot.json';
import ContributionGrid from '@/components/ContributionGrid';
import { FiGitBranch, FiGitCommit } from '@/components/icons';
import { formatRelativeTime, GITHUB_USER, type GithubEvent, type GithubSnapshot } from '@/lib/github-shared';

interface SnapshotEventWithCommits extends GithubEvent {
  payload: GithubEvent['payload'] & {
    commits?: Array<{ message?: string }>;
  };
}

function getCommitOrActionSummary(ev: SnapshotEventWithCommits): string {
  const firstCommit = ev.payload?.commits?.[0]?.message?.split('\n')[0]?.trim();
  if (firstCommit) return firstCommit;

  const refName = ev.payload?.ref?.replace(/^refs\/heads\//, '') || 'main';
  if (ev.type === 'PushEvent') {
    const count = ev.payload?.size;
    if (count && count > 0) {
      return `Pushed ${count} commit${count === 1 ? '' : 's'} to ${refName}`;
    }
    return `Pushed updates to ${refName}`;
  }

  const refType = ev.payload?.ref_type || 'branch';
  return `Created ${refType} ${refName}`;
}

export default function Now() {
  const snapshot = snapshotRaw as GithubSnapshot;
  const nowMs = snapshot.generatedAt ? Date.parse(snapshot.generatedAt) : 0;
  const githubProfileUrl = snapshot.profile?.html_url || `https://github.com/${GITHUB_USER}`;

  const recentEvents = ((snapshot.events || []) as SnapshotEventWithCommits[])
    .filter((ev) => ev.type === 'PushEvent' || ev.type === 'CreateEvent')
    .slice(0, 3);

  return (
    <section
      id="now"
      aria-labelledby="now-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Heading + Animated Contribution Graph */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>Now · Live Proof</span>
              </span>

              <h2
                id="now-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Currently Building
              </h2>

              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                Live updates from my GitHub.
              </p>
            </div>

            <ContributionGrid />

            <div>
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] transition-opacity hover:opacity-80 hover:underline"
              >
                <span>Follow on GitHub →</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Timeline Feed */}
          <div className="lg:col-span-7">
            {recentEvents.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
                <p className="font-body text-base text-[var(--text-secondary)]">
                  Currently heads-down building. Check my GitHub for the latest.
                </p>
              </div>
            ) : (
              <ol className="relative space-y-4 border-l border-[var(--border-subtle)] pl-6">
                {recentEvents.map((ev, idx) => {
                  const fullRepo = ev.repo?.name || `${GITHUB_USER}`;
                  const repoName = fullRepo.replace(/^[^/]+\//, '');
                  const repoUrl = `https://github.com/${fullRepo}`;
                  const relativeTime = nowMs > 0 ? formatRelativeTime(ev.created_at, nowMs) : '';
                  const summary = getCommitOrActionSummary(ev);
                  const isPush = ev.type === 'PushEvent';

                  return (
                    <li key={`${fullRepo}-${ev.created_at}-${idx}`} className="relative">
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-primary)]"
                      />

                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm transition-colors hover:border-[var(--border-strong)]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                              {isPush ? (
                                <FiGitCommit className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <FiGitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </span>
                            <span className="font-mono text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                              {repoName}
                            </span>
                            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                              {isPush ? 'Push' : 'Create'}
                            </span>
                          </div>

                          {relativeTime && (
                            <time
                              dateTime={ev.created_at}
                              className="font-mono text-xs text-[var(--text-muted)]"
                            >
                              {relativeTime}
                            </time>
                          )}
                        </div>

                        <p className="mt-3 font-body text-sm leading-relaxed text-[var(--text-secondary)]">
                          {summary}
                        </p>
                      </a>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
