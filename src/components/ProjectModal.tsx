'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import {
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGithub,
  FiMaximize2,
  FiX,
} from '@/components/icons';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features?: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  status: string;
  images: {
    cover: string;
    gallery: string[];
  };
}

interface ProjectModalProps {
  project: ProjectItem | null;
  triggerEl: HTMLElement | null;
  onClose: () => void;
}

export default function ProjectModal({ project, triggerEl, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollStripRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const allImages = project
    ? [project.images.cover, ...(project.images.gallery || [])]
    : [];

  // Lock body scroll and focus close button on mount; restore focus on unmount
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      if (triggerEl && typeof triggerEl.focus === 'function') {
        requestAnimationFrame(() => triggerEl.focus());
      }
    };
  }, [project, triggerEl]);

  if (!project) return null;

  const totalSlides = allImages.length;

  const goToSlide = (nextIdx: number) => {
    const wrapped = (nextIdx + totalSlides) % totalSlides;
    setActiveSlide(wrapped);
    if (scrollStripRef.current) {
      const child = scrollStripRef.current.children[wrapped] as HTMLElement | undefined;
      child?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (lightboxOpen) {
        setLightboxOpen(false);
      } else {
        onClose();
      }
      return;
    }

    if (e.key === 'ArrowRight' && totalSlides > 1) {
      e.preventDefault();
      goToSlide(activeSlide + 1);
      return;
    }

    if (e.key === 'ArrowLeft' && totalSlides > 1) {
      e.preventDefault();
      goToSlide(activeSlide - 1);
      return;
    }

    if (e.key === 'Tab' && dialogRef.current) {
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={handleKeyDown}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                {project.tagline}
              </span>
              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                {project.status}
              </span>
            </div>
            <h2 id={titleId} className="mt-1 font-display text-xl font-bold sm:text-2xl">
              {project.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Primary Cover / Active Preview */}
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <Image
              src={allImages[activeSlide]}
              alt={`${project.title} preview ${activeSlide + 1}`}
              width={1600}
              height={1000}
              className="h-auto w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen((prev) => !prev)}
              aria-label={lightboxOpen ? 'Exit zoom view' : 'Zoom screenshot'}
              className="absolute right-3 top-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-3 text-xs font-mono text-[var(--text-primary)] shadow-md hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              <FiMaximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile: Native CSS scroll-snap gallery + Prev/Next controls */}
          {totalSlides > 1 && (
            <div className="md:hidden space-y-3">
              <div
                ref={scrollStripRef}
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
                aria-label="Project gallery"
              >
                {allImages.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Select screenshot ${idx + 1}`}
                    aria-pressed={activeSlide === idx}
                    className={`w-[78%] shrink-0 snap-center overflow-hidden rounded-lg border-2 transition-colors cursor-pointer ${
                      activeSlide === idx
                        ? 'border-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      width={1600}
                      height={1000}
                      className="h-auto w-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="Previous screenshot"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer"
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeSlide + 1} / {totalSlides}
                </span>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="Next screenshot"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer"
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Desktop: Keyboard-navigable thumbnail grid + Prev/Next controls */}
          {totalSlides > 1 && (
            <div className="hidden md:block space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Gallery ({activeSlide + 1} / {totalSlides}) — Use ← / → keys
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide - 1)}
                    aria-label="Previous screenshot"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    <FiChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide + 1)}
                    aria-label="Next screenshot"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    <FiChevronRight aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {allImages.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setActiveSlide(idx);
                      setLightboxOpen(true);
                    }}
                    aria-label={`View screenshot ${idx + 1} in lightbox`}
                    aria-pressed={activeSlide === idx}
                    className={`overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                      activeSlide === idx
                        ? 'border-[var(--accent-primary)] ring-2 ring-[var(--focus-ring)]'
                        : 'border-[var(--border-subtle)] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${project.title} thumbnail ${idx + 1}`}
                      width={1600}
                      height={1000}
                      className="h-auto w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Overview
            </h3>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>
          </div>

          {/* Key Features (from projects.json) */}
          {project.features && project.features.length > 0 && (
            <div>
              <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Key Capabilities
              </h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3 text-sm text-[var(--text-secondary)]"
                  >
                    <FiCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Tech Stack */}
          <div>
            <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-6 py-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <FiGithub aria-hidden="true" />
              <span>Source Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] hover:opacity-90"
            >
              <FiExternalLink aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>

        {/* Desktop Lightbox Zoom Overlay */}
        {lightboxOpen && (
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close zoom view"
                className="absolute -top-12 right-0 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
              <Image
                src={allImages[activeSlide]}
                alt={`${project.title} zoomed preview ${activeSlide + 1}`}
                width={1600}
                height={1000}
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
