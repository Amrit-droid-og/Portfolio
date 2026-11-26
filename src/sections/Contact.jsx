'use client';

import { SOCIAL_LINKS } from '../utils/constants';
import { FiGithub, FiMail } from '@/components/icons';
import { useCursor } from '../context/CursorContext';
import Magnetic from '../components/Magnetic';

const ICON_MAP = {
  github: FiGithub,
};

export default function Contact() {
  const { enterHover, leaveHover } = useCursor();

  return (
    <footer
      id="contact"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] pt-24 pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16 grid items-start gap-12 lg:grid-cols-12">
          {/* Static Contact Details */}
          <div className="lg:col-span-12">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                04 / Connect
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Get in Touch
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                Open to collaboration, freelance, and interesting problems. Reach out directly:
              </p>

              <div className="mt-8 flex flex-col items-start gap-4">
                <a
                  href="mailto:amritprasadpanda@gmail.com"
                  onMouseEnter={() => enterHover()}
                  onMouseLeave={leaveHover}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <FiMail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>amritprasadpanda@gmail.com</span>
                </a>

                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  +91 7008863071 · Chandigarh, India
                </span>

                <a
                  href="https://github.com/Amrit-droid-og"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => enterHover()}
                  onMouseLeave={leaveHover}
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <FiGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Divider & Metadata */}
        <div className="mb-8 h-px bg-[var(--border-subtle)]" />

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="order-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] sm:order-1">
            © {new Date().getFullYear()} Amrit Prasad Panda · Built with Next.js &amp; Tailwind CSS.
          </div>

          <div className="order-1 flex items-center gap-4 sm:order-2">
            {SOCIAL_LINKS.map((social) => {
              const Icon = ICON_MAP[social.icon];
              if (!Icon) return null;
              return (
                <Magnetic key={social.label} strength={0.25}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => enterHover()}
                    onMouseLeave={leaveHover}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    aria-label={social.label}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </Magnetic>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
