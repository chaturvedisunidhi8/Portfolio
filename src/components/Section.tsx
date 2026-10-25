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
      <div className="container-page py-16 sm:py-20 lg:py-24">{children}</div>
    </section>
  );
}
