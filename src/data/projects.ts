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
}

export const projects: Project[] = [
  {
    title: 'Web Page Insights',
    description:
      'A Chrome extension that analyses web pages and provides accessibility, performance, and SEO insights in real time.',
    tech: ['JavaScript', 'Chrome APIs', 'HTML', 'CSS'],
    image: wpiImage,
    githubUrl: 'https://github.com/jojova',
  },
  {
    title: 'Bootstrap',
    description:
      'A developer onboarding CLI tool that automates project scaffolding, dependency installation, and environment setup.',
    tech: ['Node.js', 'TypeScript', 'CLI'],
    image: bootstrapImage,
    githubUrl: 'https://github.com/jojova',
  },
  {
    title: 'MSMErise',
    description:
      'A platform connecting micro and small businesses with digital tools for inventory management, invoicing, and analytics.',
    tech: ['React', 'NestJS', 'PostgreSQL', 'TypeScript'],
    image: msmeriseImage,
    githubUrl: 'https://github.com/jojova',
  },
  {
    title: 'Expense Tracker',
    description:
      'A personal finance app for tracking income and expenses with category breakdowns and monthly trend visualisations.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    image: expenseTrackerImage,
    githubUrl: 'https://github.com/jojova',
  },
];
