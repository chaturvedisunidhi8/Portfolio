import type { ReactNode } from 'react';

type Variant = 'primary' | 'outline' | 'ghost' | 'icon';

interface ButtonProps {
  children?: ReactNode;
  href?: string;
  variant?: Variant;
  onClick?: () => void;
  download?: boolean;
  ariaLabel?: string;
  title?: string;
  className?: string;
  icon?: ReactNode;
}

/** Links that still need to be filled in render as visible, inert placeholders. */
export function isPlaceholderLink(href: string): boolean {
  return href.startsWith('[');
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition duration-200 focus-visible:outline-2 coarse:min-h-11 coarse:min-w-11';

const variants: Record<Variant, string> = {
  primary:
    'bg-pine-500 px-5 py-2.5 text-white hover:bg-pine-700 hover:shadow-[0_8px_20px_-12px_rgba(79,70,229,0.7)]',
  outline:
    'border border-paper-400 bg-paper-0 px-5 py-2.5 text-ink-700 hover:border-ink-900 hover:text-ink-900',
  ghost: 'px-1 py-1 text-ink-500 hover:text-ink-900',
  icon:
    'border border-line bg-paper-0 p-2.5 text-ink-500 hover:border-paper-400 hover:text-ink-900',
};

export default function Button({
  children,
  href,
  variant = 'primary',
  onClick,
  download,
  ariaLabel,
  title,
  className = '',
  icon,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href && isPlaceholderLink(href)) {
    return (
      <button
        type="button"
        aria-disabled="true"
        aria-label={ariaLabel ? `${ariaLabel} — ${href}` : href}
        title={`${href} — set this link in src/data`}
        className={`${classes} cursor-not-allowed border-dashed opacity-60 hover:shadow-none`}
        onClick={(e) => e.preventDefault()}
      >
        {icon}
        {children}
      </button>
    );
  }

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        title={title}
        className={classes}
        download={download || undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
      className={classes}
    >
      {icon}
      {children}
    </button>
  );
}
