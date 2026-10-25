import type { OtherProject, Project } from '../types';
import { links } from './profile';

/** Point these at real project repos when they exist. */
const GITHUB_PLACEHOLDER = links.github;
const DEMO_PLACEHOLDER = '[ADD LIVE DEMO]';

export const featuredProjects: Project[] = [
  {
    id: 'architect-ai',
    title: 'Architect AI',
    description:
      'AI-powered floor planning system that generates architectural layouts based on plot dimensions, room requirements, constraints, and user preferences.',
    visual: 'floorplan',
    problem:
      'Designing a floor plan by hand means juggling plot dimensions, room requirements, and design constraints at the same time — a slow, iterative process.',
    solution:
      'Architect AI translates plot dimensions, room requirements, constraints, and user preferences into generated architectural layouts using an LLM and embeddings pipeline served through FastAPI.',
    tags: ['AI/ML', 'Generative AI', 'Python', 'FastAPI', 'LLM', 'Embeddings'],
    features: [
      'Plot-aware planning',
      'Room requirements',
      'Layout generation',
      'Constraint handling',
      'AI-powered planning',
    ],
    challenges: [
      'Turning free-form room requirements into structured, machine-checkable constraints',
      'Keeping generated layouts valid for the given plot dimensions',
      'Balancing user preferences against hard spatial constraints',
    ],
    architecture: [
      'User',
      'Frontend',
      'FastAPI',
      'Constraint Parsing',
      'LLM + Embeddings',
      'Layout Generation',
      'Response',
    ],
    github: GITHUB_PLACEHOLDER,
    live: DEMO_PLACEHOLDER,
    highlight: true,
  },
  {
    id: 'vehicle-fitness-ai',
    title: 'Vehicle Fitness AI',
    description:
      'AI-powered vehicle inspection system for image similarity analysis, automated defect detection, fitness assessment, and PDF reporting.',
    visual: 'vehicle',
    problem:
      'Manual vehicle inspections are slow and inconsistent, especially when a vehicle\u2019s current condition has to be compared against reference imagery.',
    solution:
      'Compares uploaded vehicle images with reference images through image similarity, runs automated defect detection on vehicle parts, scores overall fitness, and generates a PDF inspection report.',
    tags: ['Computer Vision', 'Python', 'Image Similarity', 'AI/ML', 'FastAPI'],
    features: [
      'Vehicle image comparison',
      'Defect detection',
      'Vehicle fitness assessment',
      'Automated PDF reporting',
    ],
    challenges: [
      'Matching user-uploaded photos against reference imagery captured under varying conditions',
      'Detecting defects at the vehicle-part level rather than the whole-image level',
      'Turning raw model outputs into a readable fitness report',
    ],
    architecture: [
      'User',
      'Frontend',
      'FastAPI',
      'Image Similarity',
      'Defect Detection',
      'Fitness Scoring',
      'PDF Report',
      'Response',
    ],
    github: GITHUB_PLACEHOLDER,
    live: DEMO_PLACEHOLDER,
  },
  {
    id: 'hospital-chatbot',
    title: 'Hospital Management AI Chatbot',
    description:
      'NLP-powered chatbot integrated with hospital data for database-backed responses using intent classification and response generation.',
    visual: 'hospital',
    problem:
      'Hospital data lives in databases, but users ask questions in natural language \u2014 raw queries do not match how people actually phrase things.',
    solution:
      'Intent classification routes natural-language questions to the right database queries, and an LLM orchestration layer built with LangChain turns the results into conversational, database-backed answers.',
    tags: ['NLP', 'LLM', 'Python', 'SQL', 'LangChain', 'FastAPI'],
    features: [
      'Natural-language queries',
      'Intent classification',
      'Database-backed responses',
      'Conversational AI',
    ],
    challenges: [
      'Classifying varied user phrasings into the correct intent',
      'Generating answers grounded in live hospital data instead of free-form text',
      'Keeping multi-turn conversations coherent',
    ],
    architecture: [
      'User',
      'Chat Interface',
      'FastAPI',
      'Intent Classification',
      'LLM Orchestration',
      'SQL Database',
      'Response Generation',
      'Response',
    ],
    github: GITHUB_PLACEHOLDER,
    live: DEMO_PLACEHOLDER,
  },
  {
    id: 'content-summarizer',
    title: 'Content Summarizer & Cold Email Generator',
    description:
      'RAG-based application for summarizing website and YouTube content and generating personalized cold emails.',
    visual: 'rag',
    problem:
      'Summarizing long website or YouTube content and writing a personalized cold email by hand takes repeated effort for every new source.',
    solution:
      'A RAG pipeline extracts and chunks website and YouTube content, retrieves the most relevant passages, and uses an LLM to generate faithful summaries and personalized cold emails.',
    tags: ['RAG', 'LLM', 'NLP', 'LangChain', 'Python'],
    features: [
      'Website content extraction',
      'YouTube content summarization',
      'RAG pipeline',
      'AI-generated summaries',
      'Personalized cold email generation',
    ],
    challenges: [
      'Extracting clean, usable content from websites and YouTube videos',
      'Retrieving the right passages from chunked content with RAG',
      'Keeping generated summaries faithful to the original source',
    ],
    architecture: [
      'User',
      'Frontend',
      'FastAPI',
      'Content Extraction',
      'Chunking + Embeddings',
      'Vector Retrieval',
      'LLM Generation',
      'Response',
    ],
    github: GITHUB_PLACEHOLDER,
    live: DEMO_PLACEHOLDER,
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: 'Library Management System',
    description: 'Automated issuing and returning workflows.',
  },
  {
    title: 'YouTube Clone',
    description: 'Video upload, search, and comments.',
  },
  {
    title: 'Text-to-Math Problem Solver',
    description:
      'Converts natural-language math problems into solvable mathematical expressions.',
  },
  {
    title: 'Voice Assistant',
    description:
      'Voice-based AI assistant using speech recognition, LLM processing, and text-to-speech.',
  },
];

/** Used by the GitHub section before live data is configured. */
export const selectedRepositories = featuredProjects.map((p) => ({
  title: p.title,
  description: p.description,
  tags: p.tags.slice(0, 3),
  link: links.github,
}));
