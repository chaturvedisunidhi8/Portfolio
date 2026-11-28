export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Credentials', id: 'credentials' },
  { label: 'Contact', id: 'contact' },
] as const;

export type PortfolioPage = 'home' | (typeof navLinks)[number]['id'];

export function pageHref(page: PortfolioPage) {
  return import.meta.env.BASE_URL + (page === 'home' ? '' : `${page}/`);
}

export function currentPage(): PortfolioPage {
  const path = window.location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/$/, '');
  const match = navLinks.find(({ id }) => id === path);
  if (match) return match.id;

  // Keep previously shared section links working.
  const legacy = navLinks.find(({ id }) => window.location.hash === `#${id}`);
  if (!path && legacy) {
    window.history.replaceState(null, '', pageHref(legacy.id) + window.location.search);
    return legacy.id;
  }

  return 'home';
}
