import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { isPlaceholderLink } from '../components/Button';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import { links, profile } from '../data/profile';

const channels = [
  {
    label: 'LinkedIn',
    value: 'sunidhi-chaturvedi-4b3664257',
    href: links.linkedin,
    icon: Linkedin,
    download: false,
  },
  {
    label: 'GitHub',
    value: links.github.replace('https://', ''),
    href: links.github,
    icon: Github,
    download: false,
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work together"
        description="Have an AI project, a collaboration, or a problem worth solving? The fastest way to reach me is email."
      />

      {/* Primary channel — oversized link */}
      <Reveal>
        <div className="border-t border-line pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">Email</p>
          <a
            href={links.email}
            className="mt-3 block font-display [overflow-wrap:anywhere] text-[clamp(1.35rem,4.4vw,2.75rem)] font-medium leading-tight tracking-[-0.025em] text-ink-900 transition-colors hover:text-pine-600 coarse:py-2.5"
          >
            {/* prefer wrapping before the @ on narrow screens */}
            {profile.email.split('@')[0]}
            <wbr />@{profile.email.split('@')[1]}
          </a>
        </div>
      </Reveal>

      {/* Secondary channels */}
      <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {channels.map((channel, i) => {
          const Icon = channel.icon;
          const placeholder = isPlaceholderLink(channel.href);
          const className =
            'group flex items-start justify-between gap-4 bg-paper-0 px-5 py-5 transition-colors';

          const inner = (
            <>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase sm:text-[10px] tracking-[0.2em] text-ink-400">
                  <Icon size={13} aria-hidden="true" />
                  {channel.label}
                </span>
                <span className="mt-2 block break-all text-sm text-ink-700 transition-colors group-hover:text-ink-900">
                  {channel.value}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pine-500"
              />
            </>
          );

          return (
            <Reveal key={channel.label} delay={i * 0.05} className="h-full">
              {placeholder ? (
                <div
                  aria-disabled="true"
                  title={`${channel.href} — set this link in src/data/profile.ts`}
                  className={`${className} h-full cursor-not-allowed opacity-60`}
                >
                  {inner}
                </div>
              ) : (
                <a
                  href={channel.href}
                  download={channel.download || undefined}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`${className} h-full hover:bg-paper-100`}
                >
                  {inner}
                </a>
              )}
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-500">
          <span className="inline-flex items-center gap-2">
            <MapPin size={14} className="text-pine-500" aria-hidden="true" />
            {profile.location}
          </span>
          <a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-ink-900 coarse:min-h-11"
          >
            <Phone size={14} className="text-pine-500" aria-hidden="true" />
            {profile.phone}
          </a>
          <a
            href={links.email}
            className="inline-flex items-center gap-2 transition-colors hover:text-ink-900 coarse:min-h-11"
          >
            <Mail size={14} className="text-pine-500" aria-hidden="true" />
            Contact by email
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
