import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import Button from '../components/Button';
import { pageHref } from '../data/nav';
import { links, profile } from '../data/profile';

const EASE = [0.22, 1, 0.36, 1] as const;

const SPECS: { label: string; value: string }[] = [
  { label: 'Role', value: 'AI/ML Engineer' },
  { label: 'Company', value: 'Zebraffe Technologies' },
  { label: 'Focus', value: 'Generative AI · RAG · Vision' },
  { label: 'Education', value: 'B.Tech CSE · 8.52 GPA' },
];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative">
      <div className="container-page pb-16 pt-10 sm:pt-12 lg:pb-20 lg:pt-14 [@media(max-height:500px)]:pt-8">
        {/* Spec-sheet rail: label · hairline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <p className="eyebrow">AI/ML Engineer · Generative AI</p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-line sm:block" />
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
          className="mt-8 max-w-5xl"
        >
          <span className="block font-display text-[clamp(2.6rem,8vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.03em] text-ink-900">
            {profile.name}
          </span>
          <span className="mt-5 block font-display text-[clamp(1.3rem,3.2vw,2.05rem)] font-normal leading-tight tracking-[-0.015em] text-ink-500">
            AI/ML Engineer <span className="text-pine-500">&amp;</span> Generative AI Developer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Button
            href={pageHref('projects')}
            icon={<ArrowRight size={15} aria-hidden="true" />}
          >
            View projects
          </Button>
          <Button
            href={links.resume}
            variant="outline"
            download
            icon={<Download size={15} aria-hidden="true" />}
          >
            Download Resume
          </Button>

          <span className="flex items-center gap-2 sm:ml-1">
            <Button
              href={links.github}
              variant="icon"
              ariaLabel="GitHub profile"
              icon={<Github size={17} aria-hidden="true" />}
            />
            <Button
              href={links.linkedin}
              variant="icon"
              ariaLabel="LinkedIn profile"
              icon={<Linkedin size={17} aria-hidden="true" />}
            />
            <Button
              href={links.email}
              variant="icon"
              ariaLabel="Send an email"
              icon={<Mail size={17} aria-hidden="true" />}
            />
          </span>
        </motion.div>

        {/* Facts strip — hairline grid, no cards */}
        <motion.dl
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: EASE }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:mt-16 lg:grid-cols-4"
        >
          {SPECS.map((spec) => (
            <div key={spec.label} className="bg-paper-0 px-5 py-4">
              <dt className="text-xs font-semibold text-ink-400">
                {spec.label}
              </dt>
              <dd className="mt-2 text-sm font-medium leading-snug text-ink-900">{spec.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
