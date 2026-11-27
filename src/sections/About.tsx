import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

const DOMAINS = [
  'Machine Learning',
  'NLP',
  'Large Language Models',
  'RAG',
  'Computer Vision',
  'Generative AI',
];

const FACTS: { label: string; value: string }[] = [
  { label: 'Primary language', value: 'Python' },
  { label: 'Core focus', value: 'Generative AI & RAG' },
  { label: 'Currently', value: 'AI/ML Engineer' },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="Professional Summary" />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal>
          <p className="max-w-[36rem] text-lg leading-relaxed text-ink-700 sm:text-xl">
            {profile.about}
          </p>

          <div className="mt-8">
            <p className="eyebrow">Domains</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {DOMAINS.map((domain) => (
                <li
                  key={domain}
                  className="rounded border border-line bg-paper-0 px-3 py-1.5 text-[0.8rem] font-medium text-ink-500 transition-colors hover:border-paper-400 hover:text-ink-700"
                >
                  {domain}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-lg border border-line bg-paper-0 p-6">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-5">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line-soft py-3 first:border-t-0 first:pt-0"
                >
                  <dt className="font-mono text-[11px] uppercase sm:text-[10px] tracking-[0.18em] text-ink-400">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
