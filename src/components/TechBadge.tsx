import type { ReactNode } from 'react';

interface TechBadgeProps {
  children: ReactNode;
  className?: string;
}

export default function TechBadge({ children, className = '' }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border border-line bg-paper-100 px-2.5 py-1 text-xs font-medium text-ink-500 transition-colors hover:border-paper-400 hover:text-ink-700 ${className}`}
    >
      {children}
    </span>
  );
}
