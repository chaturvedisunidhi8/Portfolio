import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Full-bleed hairline separating sections — the page's main rhythm device. */
  rule?: boolean;
}

export default function Section({
  id,
  children,
  className = '',
  rule = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${rule ? 'border-t border-line' : ''} ${className}`}
    >
      <div className="container-page pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">{children}</div>
    </section>
  );
}
