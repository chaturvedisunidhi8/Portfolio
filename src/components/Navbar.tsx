import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, pageHref, type PortfolioPage } from '../data/nav';
import { profile } from '../data/profile';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { useTheme } from '../hooks/useTheme';

export default function Navbar({ page }: { page: PortfolioPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  /* Scroll progress — hairline growing along the header's bottom edge */
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useLockBodyScroll(menuOpen);

  /* Close the menu when the viewport reaches desktop nav width (e.g. rotating a phone),
     otherwise it is hidden by CSS while the page stays scroll-locked. */
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-line bg-paper-50/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-pine-500"
        />

        <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
          <a
            href={pageHref('home')}
            className="font-display text-[1.05rem] coarse:flex coarse:min-h-11 coarse:items-center font-semibold tracking-[-0.01em] text-ink-900"
            aria-label={`${profile.name} — home`}
            aria-current={page === 'home' ? 'page' : undefined}
          >
            {profile.name}
            <span className="text-pine-500">.</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = page === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={pageHref(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block px-2 py-2 text-sm transition-colors coarse:py-3 lg:px-3 ${
                      isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute inset-x-2 -bottom-0.5 lg:inset-x-3 h-[2px] bg-pine-500"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="rounded-md border border-line bg-paper-0 p-2 text-ink-700 transition-colors hover:border-paper-400 hover:text-pine-600 coarse:flex coarse:h-11 coarse:w-11 coarse:items-center coarse:justify-center"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="rounded-md border border-line bg-paper-0 p-2 text-ink-700 transition-colors hover:border-paper-400 coarse:flex coarse:h-11 coarse:w-11 coarse:items-center coarse:justify-center md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-line bg-paper-50 md:hidden"
          >
            <div className="container-page flex flex-col py-4">
              {navLinks.map((link) => {
                const isActive = page === link.id;
                return (
                  <a
                    key={link.id}
                    href={pageHref(link.id)}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`border-b border-line-soft py-3.5 text-[0.95rem] transition-colors ${
                      isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
