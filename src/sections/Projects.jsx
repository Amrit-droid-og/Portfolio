'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { m, useReducedMotion } from 'framer-motion';
import projectsData from '@/data/projects.json';
import { ARCHIVED_EXPERIMENTS } from '../utils/constants';
import { FiChevronDown, FiExternalLink, FiEye, FiGithub, FiX } from '@/components/icons';
import { useReveal } from '@/hooks/useReveal';
import { useTilt } from '@/hooks/useTilt';
import Magnetic from '../components/Magnetic';
import { useCursor } from '../context/CursorContext';

const ProjectModal = dynamic(() => import('@/components/ProjectModal'), {
  ssr: true,
});

const LAYOUT_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 32,
  mass: 0.85,
};

function ProjectCard({ project, onOpenModal }) {
  const { enterHover, leaveHover } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const { ref: tiltRef, reset: resetTilt, handlers: tiltHandlers } = useTilt({
    maxTiltDeg: 5,
    maxParallaxPx: 8,
  });

  const visibleTech = project.techStack.slice(0, 4);
  const extraCount = Math.max(0, project.techStack.length - 4);

  const handleOpen = (e) => {
    resetTilt();
    onOpenModal(project, e.currentTarget);
  };

  return (
    <div
      ref={tiltRef}
      onMouseMove={tiltHandlers.onMouseMove}
      onMouseEnter={() => enterHover()}
      onMouseLeave={() => {
        tiltHandlers.onMouseLeave();
        leaveHover();
      }}
      className="tilt-card h-full"
    >
      <m.article
        layoutId={prefersReducedMotion ? undefined : `project-card-${project.id}`}
        transition={LAYOUT_SPRING}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm transition-colors hover:border-[var(--border-strong)]"
      >
        {/* Cover Image with shared layoutId & parallax */}
        <m.div
          layoutId={prefersReducedMotion ? undefined : `project-cover-${project.id}`}
          transition={LAYOUT_SPRING}
          className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
        >
          <Image
            src={project.images.cover}
            alt={`${project.title} project cover`}
            width={1200}
            height={750}
            className="tilt-parallax h-auto w-full object-cover"
          />
          <span className="absolute right-3 top-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] shadow-sm">
            {project.status}
          </span>
        </m.div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            {project.tagline}
          </span>

          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          {/* Tech Chips (Max 4 visible + "+N more") */}
          <div className="mt-5 flex flex-wrap gap-2">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]">
                +{extraCount} more
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 mt-6">
            <Magnetic strength={0.14}>
              <button
                type="button"
                onClick={handleOpen}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] transition-opacity hover:opacity-90 cursor-pointer"
              >
                <FiEye aria-hidden="true" />
                <span>View Details</span>
              </button>
            </Magnetic>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <FiGithub aria-hidden="true" />
                  <span>Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live deployment`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
                >
                  <FiExternalLink aria-hidden="true" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </m.article>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [triggerEl, setTriggerEl] = useState(null);
  const [activeTechFilter, setActiveTechFilter] = useState(null);
  const { ref: headerRef, revealed: headerRevealed } = useReveal();

  useEffect(() => {
    const onFilter = (e) => {
      setActiveTechFilter(e.detail || null);
    };
    window.addEventListener('portfolio-filter-tech', onFilter);
    return () => window.removeEventListener('portfolio-filter-tech', onFilter);
  }, []);

  const visibleProjects = activeTechFilter
    ? projectsData.filter((p) => p.techStack.includes(activeTechFilter))
    : projectsData;

  const handleOpenModal = (project, element) => {
    setTriggerEl(element);
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mb-10 flex items-center gap-4 transition-all duration-500 ease-out ${
            headerRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
          }`}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            03 / Works
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Selected Work
          </h2>
          <div className="h-px flex-1 bg-[var(--border-subtle)]" />
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Five curated engineering builds across WebGL voxel simulation, real-time collaboration,
            privacy-first browsing, interactive learning, and spatial data pipelines.
          </p>

          {activeTechFilter && (
            <button
              type="button"
              onClick={() => setActiveTechFilter(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--accent-primary)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs text-[var(--accent-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <span>Filter: {activeTechFilter}</span>
              <FiX className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 5 Curated Project Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        {/* Collapsed Archive & Experiments Section */}
        <details className="group mt-16 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
            <span>Archive &amp; Experiments ({ARCHIVED_EXPERIMENTS.length})</span>
            <FiChevronDown
              className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHIVED_EXPERIMENTS.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-5"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  {exp.tagline}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {exp.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center gap-4 pt-4">
                  <a
                    href={exp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <FiGithub aria-hidden="true" />
                    <span>Code</span>
                  </a>
                  {exp.liveUrl && (
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] hover:underline"
                    >
                      <FiExternalLink aria-hidden="true" />
                      <span>Open</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>

      {/* Dynamically Loaded Accessible Project Modal with AnimatePresence */}
      <ProjectModal
        project={selectedProject}
        triggerEl={triggerEl}
        onClose={handleCloseModal}
      />
    </section>
  );
}
