import wpiImage from '../assets/WPI.jpeg';
import deskcalImage from '../assets/DeskCal.jpg';
import expenseTrackerImage from '../assets/ExpenseTracker.png';
import msmeriseImage from '../assets/MSMErise.png';
import gymStreakImage from '../assets/GymStreak.png';
import portfolioImage from '../assets/Portfolio.png';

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
      'Built an **AI web assistant** that lets you chat with any webpage via **RAG**, summarize **YouTube videos**, and query **CSV files** in plain English—paired with a **Chrome extension** for one-click access.',
    tech: [
      'React',
      'TypeScript',
      'Plasmo',
      'FastAPI',
      'LangChain',
      'ChromaDB',
      'PandasAI',
      'MongoDB',
    ],
    image: wpiImage,
    githubUrl: 'https://github.com/jojova/webpage-insights',
  },
  {
    title: 'DeskCal',
    description:
      'Created a **live Windows wallpaper calendar** that sits behind desktop icons, supports **click-through mode**, and syncs **multiple Google Calendar & Tasks** accounts offline.',
    tech: [
      'Tauri v2',
      'Rust',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'SQLite',
      'Win32 API',
      'Google Calendar API',
    ],
    image: deskcalImage,
    githubUrl: 'https://github.com/jojova/deskcal',
  },
  {
    title: 'Expense Tracker',
    description:
      'Built a **personal finance tracker** to log daily income and expenses, filter by **month or category**, and visualize spending trends on a **serverless AWS** backend.',
    tech: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'NestJS',
      'AWS Lambda',
      'DynamoDB',
      'Firebase Auth',
      'Recharts',
    ],
    image: expenseTrackerImage,
    githubUrl: 'https://github.com/jojova/expense-tracker',
  },
  {
    title: 'MSMErise',
    description:
      'Co-built an **MSME portal** for **crowdfunding**, **investment tracking**, and an **industrial equipment marketplace**. Won **2nd place** at the Summer Startup Festival Archathon.',
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'ApexCharts',
      'NestJS',
      'TypeScript',
      'JWT',
    ],
    image: msmeriseImage,
    githubUrl: 'https://github.com/jojova/MSMErise',
  },
  {
    title: 'GymStreak',
    description:
      'Built a **workout tracker** for logging sets and weights with a **90s rest timer**, browsing **routine templates**, and keeping **training streaks** alive.',
    tech: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase',
      'PostgreSQL',
      'Zustand',
      'Dexie',
      'Radix UI',
    ],
    image: gymStreakImage,
    githubUrl: 'https://github.com/jojova/gym-streak',
  },
  {
    title: 'Portfolio',
    description:
      'Designed and built my **personal portfolio** as a fast, **type-safe React SPA** with a **dark blue-accented UI** and **Firebase Hosting** deployment.',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Radix UI',
      'Firebase Hosting',
    ],
    image: portfolioImage,
    githubUrl: 'https://github.com/jojova/portfolio',
  },
];
