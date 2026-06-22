import wpiImage from '../assets/WPI.jpeg';
import bootstrapImage from '../assets/Bootstrap.png';
import msmeriseImage from '../assets/MSMErise.png';
import expenseTrackerImage from '../assets/ExpenseTracker.png';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  githubUrl: string;
  demoUrl?: string;
  publication?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    title: 'WebPage Insights',
    description:
      'A browser-integrated tool for real-time webpage summarisation, video transcription, and CSV data visualisation. Includes a Plasmo-based Chrome extension with image scraping and auto-captioning — reduced content processing time by 70%.',
    tech: ['React', 'TypeScript', 'Plasmo', 'FastAPI', 'LangChain', 'HuggingFace', 'SpaCy'],
    image: wpiImage,
    githubUrl: 'https://github.com/jojova',
  },
  {
    title: 'Bootstrap',
    description:
      'A QR code-based asset management web app for restaurant institutions, deployed to production and actively used by two restaurants in Singapore. Built and shipped the full stack — frontend, backend, APIs, and AWS infrastructure — within 3 months.',
    tech: ['React', 'TypeScript', 'NestJS', 'AWS Lambda', 'RDS', 'EC2', 'API Gateway'],
    image: bootstrapImage,
    githubUrl: 'https://github.com/jojova',
  },
  {
    title: 'MSMErise',
    description:
      'A web platform for small and medium enterprises covering asset management, investment and lending portfolio tracking, crowdfunding project management, and a shared marketplace.',
    tech: ['React', 'TypeScript', 'NestJS', 'AWS Lambda', 'DynamoDB'],
    image: msmeriseImage,
    githubUrl: 'https://github.com/jojova',
  },
  {
    title: 'AI-Generated Text Detector',
    description:
      'Fine-tuned a BERT binary classifier on 1M+ academic abstracts to distinguish AI-generated from human-written text. Computed readability metrics (Flesch-Kincaid, Gunning Fog, SMOG) at scale and tracked lexical frequency shifts. Published in Humanities and Social Sciences Communications (Nature Portfolio), July 2025.',
    tech: ['Python', 'HuggingFace Transformers', 'BERT', 'pandas'],
    image: expenseTrackerImage,
    githubUrl: 'https://github.com/jojova',
    publication: {
      label: 'Nature Portfolio',
      href: 'https://www.nature.com/articles/s41599-025-04836-7',
    },
  },
];
