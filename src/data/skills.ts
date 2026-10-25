import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    icon: 'code',
    items: ['Python', 'C++'],
  },
  {
    title: 'AI / ML',
    icon: 'brain',
    items: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision'],
  },
  {
    title: 'Generative AI',
    icon: 'sparkles',
    items: ['LLMs', 'RAG', 'LangChain', 'LlamaIndex', 'Embeddings', 'Prompt Engineering'],
  },
  {
    title: 'Frameworks',
    icon: 'layers',
    items: ['TensorFlow', 'Scikit-learn', 'Hugging Face', 'FastAPI'],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    icon: 'tools',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter'],
  },
];

export interface ExpertiseCard {
  title: string;
  icon: string;
  items: string[];
}

export const expertiseCards: ExpertiseCard[] = [
  {
    title: 'Generative AI',
    icon: 'sparkles',
    items: [
      'LLM Applications',
      'RAG',
      'Prompt Engineering',
      'Embeddings',
      'AI Agents',
      'Conversational AI',
    ],
  },
  {
    title: 'NLP',
    icon: 'message',
    items: [
      'Intent Classification',
      'Text Processing',
      'Sentiment Analysis',
      'Chatbots',
      'Information Retrieval',
    ],
  },
  {
    title: 'Computer Vision',
    icon: 'eye',
    items: ['Image Similarity', 'Defect Detection', 'Image Analysis', 'Visual AI'],
  },
  {
    title: 'AI Engineering',
    icon: 'server',
    items: [
      'FastAPI',
      'REST APIs',
      'Database Integration',
      'AI Application Development',
      'Model Integration',
    ],
  },
];
