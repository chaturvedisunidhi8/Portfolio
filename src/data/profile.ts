import type { Stat } from '../types';

export const profile = {
  name: 'Sunidhi Chaturvedi',
  firstName: 'Sunidhi',
  fullTitle: 'AI/ML Engineer | Generative AI Developer',
  headlineLine1: 'AI/ML Engineer',
  headlineLine2: 'Generative AI Developer',
  tagline: 'AI/ML Engineer working with LLMs, RAG, NLP, and Computer Vision in Python.',
  about:
    'AI/ML Engineer with hands-on experience building applications in Generative AI, NLP, and Computer Vision. I have worked on AI-based image inspection and defect detection, NLP chatbots, voice assistants, and RAG-based applications. I work mainly in Python with LangChain and FastAPI, and I enjoy taking a model from experimentation to a usable, reliable application.',
  location: 'Ghaziabad, Uttar Pradesh, India',
  phone: '+91 8929311899',
  email: 'sunidhichaturvedi258012@gmail.com',
  stats: [
    { value: '10+', label: 'AI Projects' },
    { value: 'Generative AI', label: 'Core Focus' },
    { value: 'Python', label: 'Primary Language' },
    { value: 'AI/ML Engineer', label: 'Current Role' },
  ] satisfies Stat[],
};

/** GitHub profile — override with VITE_GITHUB_USERNAME in .env if needed. */
export const GITHUB_USERNAME =
  (import.meta.env.VITE_GITHUB_USERNAME ?? '').trim() || 'chaturvedisunidhi8';

export const links = {
  email: `mailto:${profile.email}`,
  linkedin: 'https://www.linkedin.com/in/sunidhi-chaturvedi-4b3664257/',
  github: `https://github.com/${GITHUB_USERNAME}`,
  resume: `${import.meta.env.BASE_URL}Resume.pdf`,
};
