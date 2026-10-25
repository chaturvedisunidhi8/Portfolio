import { Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import TechBadge from '../components/TechBadge';
import { earlierEducation, featuredEducation } from '../data/education';
import { otherCertifications, priorityCertifications } from '../data/certifications';

const education = [featuredEducation, ...earlierEducation];

export default function Credentials() {
  return (
    <Section id="credentials">
      <SectionHeading
        eyebrow="Credentials"
        title="Education & certifications"
        description="Formal qualification plus focused credentials across Generative AI, Machine Learning, NLP, and Python."
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Education */}
        <Reveal>
          <p className="eyebrow">Education</p>
          <dl className="mt-5 border-t border-line">
            {education.map((item, i) => (
              <div key={item.label} className="border-b border-line py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <dt
                    className={`font-display font-medium tracking-[-0.01em] text-ink-900 ${
                      i === 0 ? 'text-lg sm:text-xl' : 'text-base'
                    }`}
                  >
                    {item.label}
                  </dt>
                  <dd className="font-mono text-xs tracking-[0.14em] text-ink-400">
                    {item.year}
                  </dd>
                </div>

                <p className="mt-1.5 text-sm text-ink-500">{item.institution}</p>

                {item.detail ? (
                  <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-pine-600">
                    <Check size={14} aria-hidden="true" />
                    {item.detailLabel ? `${item.detailLabel} ` : ''}
                    {item.detail}
                  </p>
                ) : null}
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={0.08}>
          <p className="eyebrow">Certifications</p>

          <ul className="mt-5 border-t border-line">
            {priorityCertifications.map((cert) => (
              <li
                key={cert}
                className="flex items-center justify-between gap-4 border-b border-line py-3.5"
              >
                <span className="text-[0.95rem] text-ink-900">{cert}</span>
                <Check size={15} aria-hidden="true" className="shrink-0 text-pine-500" />
              </li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
            Also certified in
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {otherCertifications.map((cert) => (
              <li key={cert}>
                <TechBadge>{cert}</TechBadge>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
