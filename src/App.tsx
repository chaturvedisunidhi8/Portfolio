import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './sections/About';
import Contact from './sections/Contact';
import Credentials from './sections/Credentials';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import { navLinks, type PortfolioPage } from './data/nav';

const pages = {
  home: Hero,
  about: About,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  credentials: Credentials,
  contact: Contact,
} satisfies Record<PortfolioPage, () => JSX.Element>;

export default function App({ page }: { page: PortfolioPage }) {
  const Page = pages[page];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-ink-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-paper-0"
        >
          Skip to content
        </a>

        <Navbar page={page} />

        <main id="main" tabIndex={-1} className="flex-1 pt-16">
          <Page />
          {page === 'home' && navLinks.map(({ id }) => {
            const Section = pages[id];
            return <Section key={id} />;
          })}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
