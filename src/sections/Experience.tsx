import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { experience } from '../data/experience';

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Experience"
        description="Production AI work — computer vision at Zebraffe Technologies, conversational AI at Atrivias Technology."
      />

      <ol>
        {experience.map((job, i) => (
          <li key={job.company}>
            <Reveal delay={i * 0.06}>
              <div className="grid gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 lg:grid-cols-[15rem_1fr] lg:gap-12">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-400">
                    {job.period}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-ink-900 sm:text-2xl">
                      {job.company}
                    </h3>
                    {job.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded border border-pine-100 bg-pine-50 px-2 py-0.5 font-mono text-[11px] uppercase sm:text-[10px] tracking-[0.14em] text-pine-600">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-pine-500" />
                        Current
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-pine-600">{job.role}</p>

                  <ul className="mt-5 space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-700"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-4 shrink-0 bg-pine-500"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
