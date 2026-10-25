import type { LucideIcon } from 'lucide-react';
import { Code2, BrainCircuit, Layers, Database, Sparkles, Wrench } from 'lucide-react';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import TechBadge from '../components/TechBadge';
import { expertiseCards, skillGroups } from '../data/skills';

const GROUP_ICONS: Record<string, LucideIcon> = {
  code: Code2,
  brain: BrainCircuit,
  sparkles: Sparkles,
  layers: Layers,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Domains & toolchain"
        description="Where I work, and what I work with — Python-first across ML, NLP, Generative AI, and the APIs and databases that ship it."
      />

      {/* Domains — hairline grid, no icon tiles */}
      <Reveal>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {expertiseCards.map((card) => (
            <div key={card.title} className="bg-paper-0 p-6">
              <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-ink-900">
                {card.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug text-ink-500"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] h-px w-3 shrink-0 bg-pine-500"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Toolchain — labelled rows */}
      <div className="mt-12">
        <p className="eyebrow">Toolchain</p>

        <dl className="mt-5 border-t border-line">
          {skillGroups.map((group, i) => {
            const Icon = GROUP_ICONS[group.icon] ?? Code2;
            return (
              <Reveal key={group.title} delay={i * 0.04}>
                <div className="grid gap-3 border-b border-line py-4 md:grid-cols-[13rem_1fr] md:items-center md:gap-10">
                  <dt className="flex items-center gap-2.5">
                    <Icon size={15} aria-hidden="true" className="shrink-0 text-pine-500" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                      {group.title}
                    </span>
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TechBadge key={item}>{item}</TechBadge>
                    ))}
                  </dd>
                </div>
              </Reveal>
            );
          })}
        </dl>
      </div>
    </Section>
  );
}
