import wpiImage from '../assets/WPI.jpeg';
import bootstrapImage from '../assets/Bootstrap.png';
import msmeriseImage from '../assets/MSMErise.png';
import expenseTrackerImage from '../assets/ExpenseTracker.png';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  githubUrl?: string;
  githubNote?: string; // shown as tooltip when githubUrl is absent
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    title: 'WebPage Insights',
    description:
      'A browser-integrated tool for real-time webpage summarisation, video transcription, and CSV data visualisation. Includes a Plasmo-based Chrome extension with image scraping and auto-captioning — reduced content processing time by 70%.',
    tech: [
      'React',
      'TypeScript',
      'Plasmo',
      'FastAPI',
      'LangChain',
      'HuggingFace',
      'SpaCy',
    ],
    image: wpiImage,
    githubUrl: 'https://github.com/jojova?tab=repositories&q=webpage-insights',
  },
  {
    title: 'Bootstrap',
    description:
      'A QR code-based asset management web app for restaurant institutions, deployed to production and actively used by two restaurants in Singapore. Built and shipped the full stack — frontend, backend, APIs, and AWS infrastructure — within 3 months.',
    tech: [
      'React',
      'TypeScript',
      'NestJS',
      'AWS Lambda',
      'RDS',
      'EC2',
      'API Gateway',
    ],
    image: bootstrapImage,
    githubNote: 'Enterprise project — repository is private and cannot be shared.',
  },
  {
    title: 'MSMErise',
    description:
      'A web platform for small and medium enterprises covering asset management, investment and lending portfolio tracking, crowdfunding project management, and a shared marketplace.',
    tech: ['React', 'TypeScript', 'NestJS', 'AWS Lambda', 'DynamoDB'],
    image: msmeriseImage,
    githubUrl: 'https://github.com/jojova?tab=repositories&q=MSMErise',
  },
  {
    title: 'Expense Tracker',
    description:
      'A personal finance web app to log and review daily transactions. Add, edit, and delete transactions with category, mode, amount, and date. Browse by month with income/expense summaries, search and filter across all fields, and highlights the transaction you just added or edited.',
    tech: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Firebase',
      'TanStack Query',
      'Jotai',
      'Radix UI',
    ],
    image: expenseTrackerImage,
    githubUrl: 'https://github.com/jojova?tab=repositories&q=expense-tracker',
  },
];
