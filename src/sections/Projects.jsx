'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { m, useReducedMotion } from 'framer-motion';
import projectsData from '@/data/projects.json';
import { ARCHIVED_EXPERIMENTS } from '../utils/constants';
import { FiChevronDown, FiExternalLink, FiEye, FiGithub, FiX } from '@/components/icons';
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

const BENTO_SPANS = [
  'md:col-span-4',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
];

function BentoProjectCard({ project, spanClass, onOpenModal }) {
  const { enterHover, leaveHover } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const { ref: tiltRef, reset: resetTilt, handlers: tiltHandlers } = useTilt({
    maxTiltDeg: 4,
    maxParallaxPx: 8,
  });

  const visibleTech = project.techStack.slice(0, 3);
  const extraCount = Math.max(0, project.techStack.length - 3);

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
      className={`tilt-card h-full w-[85vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink ${spanClass}`}
    >
      <m.article
        layoutId={prefersReducedMotion ? undefined : `project-card-${project.id}`}
        transition={LAYOUT_SPRING}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] transition-[border-color,transform] duration-150 active:scale-[0.98] md:active:scale-100 md:rounded-none md:border-[0.5px] md:border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
      >
        {/* Cover Image with shared layoutId & parallax */}
        <m.div
          layoutId={prefersReducedMotion ? undefined : `project-cover-${project.id}`}
          transition={LAYOUT_SPRING}
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
        >
          <Image
            src={project.images.cover}
            alt={`${project.title} project cover`}
            width={1200}
            height={750}
            sizes="(max-width: 768px) 85vw, 50vw"
            className="tilt-parallax h-full w-full object-cover"
          />
          <span className="glass-island absolute right-3 top-3 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            {project.status}
          </span>
        </m.div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
            {project.tagline}
          </span>

          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          {/* Tech Chips */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                +{extraCount}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 mt-5">
            <Magnetic strength={0.14}>
              <button
                type="button"
                onClick={handleOpen}
                aria-label={`Inspect ${project.title} details`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--text-primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-canvas)] transition-opacity hover:opacity-90 cursor-pointer"
              >
                <FiEye aria-hidden="true" />
                <span>Inspect</span>
              </button>
            </Magnetic>

            <div className="flex items-center gap-1.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <FiGithub aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live deployment`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--accent-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <FiExternalLink aria-hidden="true" />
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

  const sectionRef = useRef(null);
  const bentoGridRef = useRef(null);

  useEffect(() => {
    const onFilter = (e) => {
      setActiveTechFilter(e.detail || null);
    };
    window.addEventListener('portfolio-filter-tech', onFilter);
    return () => window.removeEventListener('portfolio-filter-tech', onFilter);
  }, []);

  // Isometric Snapping -> Lift to Flat on Scroll (GSAP ScrollTrigger, transform & opacity only)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (reduced || !isDesktop || !bentoGridRef.current || !sectionRef.current) return;

    let ctx;
    let active = true;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (!active || !bentoGridRef.current || !sectionRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
      });
      ctx = gsap.context(() => {
        gsap.fromTo(
          bentoGridRef.current,
          {
            rotateX: 42,
            rotateZ: -24,
            scale: 0.9,
            y: 60,
            opacity: 0.72,
          },
          {
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 25%',
              scrub: 0.85,
            },
          }
        );
      }, sectionRef);
    })();

    return () => {
      active = false;
      ctx?.revert();
    };
  }, [activeTechFilter]);

  const visibleProjects = activeTechFilter
    ? projectsData.filter((p) => p.techStack.includes(activeTechFilter))
    : projectsData;

  const isFullBento = !activeTechFilter && visibleProjects.length === 5;

  const handleOpenModal = (project, element) => {
    setTriggerEl(element);
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Selected Work
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Five flagship engineering builds across WebGL simulation, real-time sync, privacy
              tooling, interactive learning, and spatial pipelines.
            </p>
          </div>

          {activeTechFilter && (
            <button
              type="button"
              onClick={() => setActiveTechFilter(null)}
              className="glass-island inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <span>Filter: {activeTechFilter}</span>
              <FiX className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Mobile: Horizontal Swipe Carousel | Desktop: Gapless Isometric Bento Grid */}
        <div className="isometric-bento-stage">
          <div
            ref={bentoGridRef}
            className={`flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 md:grid md:gap-0 md:overflow-hidden md:rounded-3xl md:border md:border-[var(--border-strong)] md:bg-[var(--bg-surface)] md:antigravity-float will-change-[transform,opacity] ${
              isFullBento ? 'md:grid-cols-6' : 'md:grid-cols-2'
            }`}
          >
            {visibleProjects.map((project, idx) => (
              <BentoProjectCard
                key={project.id}
                project={project}
                spanClass={isFullBento ? BENTO_SPANS[idx] || 'md:col-span-2' : ''}
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>
        </div>

        {/* Collapsed Archive & Experiments */}
        <details className="glass-island group mt-16 rounded-2xl p-6">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
            <span>Archive &amp; Experiments ({ARCHIVED_EXPERIMENTS.length})</span>
            <FiChevronDown
              className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
