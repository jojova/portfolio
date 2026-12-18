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
      'AI-powered web assistant with a FastAPI backend, React/Vite frontend, and Plasmo browser extension. Supports webpage Q&A via RAG (LangChain + ChromaDB), YouTube transcript and text summarization with spaCy, and natural-language CSV analysis and charting with PandasAI.',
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
      'Interactive Windows desktop wallpaper calendar and task planner built with Tauri v2 (Rust), React 19, and Tailwind CSS v4. Embeds behind desktop icons via the Win32 WorkerW layer, toggles between click-through and edit modes, and syncs multiple Google Calendar and Tasks accounts via PKCE OAuth 2.0 with local SQLite caching.',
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
      'Full-stack personal finance app for tracking income and expenses, pairing a React 19 + TypeScript SPA with a serverless NestJS API on AWS Lambda and DynamoDB. Features Google sign-in via Firebase Auth, month and category filtering, and interactive spending analytics with Recharts.',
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
      'Full-stack web platform for micro, small, and medium enterprises (MSMEs) to manage crowdfunding campaigns, track investment portfolios, and list or browse industrial assets. Built with React, Vite, Tailwind CSS, and a NestJS REST API; won 2nd place at the Summer Startup Festival Archathon at GEC Thrissur.',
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
      'Workout tracking web application for logging gym sessions, managing routine templates, and tracking training streaks. Built with React 19, TypeScript, Tailwind CSS v4, Zustand, and Dexie (IndexedDB), backed by Supabase Auth and PostgreSQL.',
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
      'Personal portfolio website built as a client-side single-page application with React, TypeScript, Vite, and Tailwind CSS, hosted on Firebase Hosting. Features typed content modules for experience, projects, and skills, an expandable work timeline, and responsive navigation.',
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
