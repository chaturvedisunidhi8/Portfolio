import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Two-column editorial heading: mono label on the rail, display title beside it.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={`mb-10 lg:mb-14 ${className}`}>
      <Reveal>
        <div
          className={`grid gap-3 lg:grid-cols-[13rem_1fr] lg:gap-10 ${
            centered ? 'text-center lg:text-left' : ''
          }`}
        >
          <div className={centered ? 'flex justify-center lg:justify-start' : ''}>
            <p className="eyebrow">{eyebrow}</p>
          </div>

          <div>
            <h2 className="section-title">{title}</h2>
            {description ? (
              <p className="mt-4 max-w-2xl text-[0.975rem] leading-relaxed text-ink-500 sm:text-base">
                {description}
              </p>
            ) : null}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
