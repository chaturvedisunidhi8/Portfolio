import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import Button, { isPlaceholderLink } from './Button';
import ProjectVisual from './ProjectVisual';
import TechBadge from './TechBadge';
import type { Project } from '../types';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ModalHeading({ children }: { children: string }) {
  return (
    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">{children}</h4>
  );
}

/** Full project breakdown: overview, solution, architecture, features, challenges, links. */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-black/50 p-4 backdrop-blur-sm sm:p-6 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="mx-auto w-full max-w-3xl overflow-clip rounded-lg border border-line bg-paper-0 shadow-[0_40px_100px_-30px_rgba(21,20,15,0.35)]"
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.99, y: 6 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close — zero-height sticky rail, so it stays reachable while the dialog scrolls */}
        <div className="sticky top-0 z-10 h-0">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-md border border-line bg-paper-0 text-ink-500 transition-colors hover:border-paper-400 hover:text-ink-900 sm:right-7 sm:top-7 sm:h-10 sm:w-10 coarse:h-11 coarse:w-11"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Header */}
        <div className="border-b border-line p-6 sm:p-7">
          <div>
            <p className="eyebrow pr-14">{project.tags.slice(0, 2).join(' · ')}</p>
            <h3
              id="project-modal-title"
              className="mt-4 pr-14 font-display text-2xl font-medium tracking-[-0.02em] text-ink-900 sm:text-3xl"
            >
              {project.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <TechBadge key={tag}>{tag}</TechBadge>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-7 p-6 sm:p-7">
          {/* Visual */}
          <div className="aspect-video overflow-hidden rounded-lg border border-line bg-paper-100">
            <ProjectVisual kind={project.visual} />
          </div>

          {/* Overview */}
          <div className="space-y-2">
            <ModalHeading>Problem</ModalHeading>
            <p className="text-sm leading-relaxed text-ink-700">{project.problem}</p>
          </div>

          {/* Solution */}
          <div className="space-y-2">
            <ModalHeading>Solution</ModalHeading>
            <p className="text-sm leading-relaxed text-ink-700">{project.solution}</p>
          </div>

          {/* Architecture */}
          <div className="space-y-3">
            <ModalHeading>Architecture</ModalHeading>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="System architecture flow">
              {project.architecture.map((stage, i) => (
                <li key={stage} className="flex items-center gap-2">
                  <span className="rounded border border-line bg-paper-100 px-2.5 py-1.5 font-mono text-[11px] text-ink-500">
                    {stage}
                  </span>
                  {i < project.architecture.length - 1 ? (
                    <ArrowRight size={13} className="text-pine-500" aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          {/* Key features */}
          <div className="space-y-3">
            <ModalHeading>Key Features</ModalHeading>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-700">
                  <Check size={15} className="mt-0.5 shrink-0 text-pine-500" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div className="space-y-3">
            <ModalHeading>Challenges</ModalHeading>
            <ul className="space-y-2.5">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5 text-sm text-ink-500">
                  <AlertTriangle
                    size={15}
                    className="mt-0.5 shrink-0 text-ink-400"
                    aria-hidden="true"
                  />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          {isPlaceholderLink(project.live) ? null : (
            <div className="flex flex-wrap gap-3 border-t border-line pt-6">
              <Button
                href={project.live}
                variant="outline"
                className="px-5 py-2.5"
                ariaLabel={`${project.title} live demo`}
                icon={<ExternalLink size={15} aria-hidden="true" />}
              >
                Live Demo
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
