import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { isPlaceholderLink } from '../components/Button';
import OpenSource from '../components/OpenSource';
import ProjectModal from '../components/ProjectModal';
import ProjectVisual from '../components/ProjectVisual';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import TechBadge from '../components/TechBadge';
import { featuredProjects, otherProjects } from '../data/projects';
import type { Project } from '../types';

const highlight = featuredProjects.find((p) => p.highlight) ?? featuredProjects[0];
const otherFeatured = featuredProjects.filter((p) => p.id !== highlight.id);

const BACKBONE = [
  'User input',
  'FastAPI',
  'Orchestration',
  'LLM / ML model',
  'RAG + vector search',
  'Database',
  'Grounded response',
];

const PRINCIPLES = [
  'REST APIs with FastAPI',
  'Vector search for RAG',
  'Database-backed responses',
];

function ProblemSolution({ project, compact = false }: { project: Project; compact?: boolean }) {
  const bodyClass = compact
    ? 'text-xs leading-relaxed text-ink-500 line-clamp-2'
    : 'text-sm leading-relaxed text-ink-500';
  return (
    <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
      <div>
        <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pine-600 sm:text-[10px]">Problem</h4>
        <p className={`mt-2 ${bodyClass}`}>{project.problem}</p>
      </div>
      <div>
        <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400 sm:text-[10px]">Solution</h4>
        <p className={`mt-2 ${bodyClass}`}>{project.solution}</p>
      </div>
    </div>
  );
}

function CardActions({ project, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        className="inline-flex items-center gap-2 rounded-md bg-pine-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pine-700 coarse:min-h-11"
      >
        View details
        <ArrowRight size={15} aria-hidden="true" />
      </button>

      {isPlaceholderLink(project.live) ? null : (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-ink-500 transition-colors hover:text-ink-900 coarse:py-3"
        >
          Live demo
        </a>
      )}
    </div>
  );
}

export default function FeaturedProjects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeModal = useCallback(() => setActiveId(null), []);

  const open = useCallback((id: string) => setActiveId(id), []);
  const activeProject = featuredProjects.find((p) => p.id === activeId) ?? null;

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Featured AI projects"
        description="Systems I have designed and built end to end — generative AI, computer vision, conversational AI, and RAG."
      />

      {/* Flagship */}
      <Reveal>
        <article className="panel overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-video overflow-hidden border-b border-line bg-paper-100 lg:aspect-auto lg:min-h-[400px] lg:border-b-0 lg:border-r">
              <ProjectVisual kind={highlight.visual} />
            </div>

            <div className="p-7 sm:p-9">
              <p className="eyebrow">{highlight.tags.slice(0, 2).join(' · ')}</p>

              <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-ink-900 sm:text-3xl">
                {highlight.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                {highlight.description}
              </p>

              <div className="mt-6">
                <ProblemSolution project={highlight} />
              </div>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2" aria-label="Key features">
                {highlight.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink-700">
                    <Check size={14} className="mt-1 shrink-0 text-pine-500" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {highlight.tags.map((tag) => (
                  <TechBadge key={tag}>{tag}</TechBadge>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <button
                  type="button"
                  onClick={() => open(highlight.id)}
                  className="inline-flex items-center gap-2 rounded-md bg-pine-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pine-700 coarse:min-h-11"
                >
                  View details
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                {isPlaceholderLink(highlight.live) ? null : (
                  <a
                    href={highlight.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-ink-700 transition-colors hover:text-ink-900 coarse:py-3"
                  >
                    Live demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      {/* Remaining featured projects */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {otherFeatured.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.06} className="h-full">
            <article className="card card-hover group flex h-full flex-col overflow-hidden">
              <div className="aspect-video overflow-hidden border-b border-line bg-paper-100">
                <ProjectVisual kind={project.visual} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-ink-900 sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{project.description}</p>

                <div className="mt-5">
                  <ProblemSolution project={project} compact />
                </div>

                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Key features">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-1.5 text-xs text-ink-500">
                      <Check size={12} className="shrink-0 text-pine-500" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <TechBadge key={tag} className="!text-[11px] sm:!text-[10px]">
                      {tag}
                    </TechBadge>
                  ))}
                </div>

                <CardActions project={project} onOpen={open} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Also built */}
      <Reveal>
        <div className="mt-14">
          <p className="eyebrow">Also built</p>
          <ul className="mt-5 grid gap-x-12 border-t border-line sm:grid-cols-2">
            {otherProjects.map((project) => (
              <li
                key={project.title}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 border-b border-line py-3.5"
              >
                <span className="text-[0.95rem] font-medium text-ink-900">{project.title}</span>
                <span className="text-sm text-ink-500">{project.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Architecture — folded in from the old standalone section */}
      <Reveal>
        <div className="mt-14">
          <p className="eyebrow">How these systems are built</p>

          <ol
            className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2"
            aria-label="AI application architecture flow"
          >
            {BACKBONE.map((stage, i) => (
              <li key={stage} className="flex items-center gap-2">
                <span className="rounded border border-line bg-paper-0 px-2.5 py-1.5 font-mono text-[11px] text-ink-500">
                  {stage}
                </span>
                {i < BACKBONE.length - 1 ? (
                  <ArrowRight size={12} className="text-pine-500" aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </ol>

          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5">
            {PRINCIPLES.map((principle) => (
              <li key={principle} className="text-sm text-ink-500">
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Open source */}
      <div className="mt-14">
        <OpenSource />
      </div>

      <AnimatePresence>
        {activeProject ? (
          <ProjectModal project={activeProject} onClose={closeModal} />
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
