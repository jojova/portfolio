export interface Experience {
  company: string;
  role: string;
  location: string;
  startDate: string; // "YYYY-MM"
  endDate: string | null; // null = present
  description: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    company: 'Visteon Corporation',
    role: 'Software Engineer (Promoted to Software Engineer II)',
    location: 'Trivandrum, India',
    startDate: '2024-08',
    endDate: '2026-09',
    description: [
      'Built backend APIs and OEM admin dashboard for vehicle management — enabling OEMs to configure models, variants, and country-specific app releases across multiple vehicle models and variants serving 2.2M+ users.',
      'Developed an AI chatbot using LangChain, LangGraph, and AWS Bedrock that converts natural language queries into SQL via RAG, renders results as tables or visual graphs, and includes guardrails for sensitive content filtering.',
      'Designed an LLM evaluation framework with Langfuse tracking response quality, latency (TTFT), and cost across multiple models using LLM-as-a-Judge — enabling structured model selection with ~90% inference cost reduction.',
      'Automated production release workflows with CI/CD pipelines using Jenkins and Docker; led data migrations during architectural changes with zero data loss.',
      'Revamped the Developer Portal v2 with improved UI/UX for third-party developer onboarding and new OEM partnership adoption.',
    ],
    tech: [
      'React',
      'NestJS',
      'TypeScript',
      'LangChain',
      'LangGraph',
      'AWS Bedrock',
      'Langfuse',
      'PostgreSQL',
      'Docker',
      'Jenkins',
    ],
  },
  {
    company: 'Visteon Corporation',
    role: 'Software Engineer Intern',
    location: 'Trivandrum, India',
    startDate: '2024-01',
    endDate: '2024-06',
    description: [
      'Built the Admin Portal PoC for AllGo using React and TypeScript, enabling internal tracking and performance monitoring of third-party apps across OEM manufacturers and vehicle models.',
      'Implemented OEM and vehicle configuration management features, and created reporting interfaces for app performance metrics across platforms.',
    ],
    tech: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'REST APIs'],
  },
  {
    company: 'Homomorphic Software Pvt. Ltd.',
    role: 'Software Engineer Intern',
    location: 'Kochi, India',
    startDate: '2023-05',
    endDate: '2023-07',
    description: [
      'Built Bootstrap, a QR code-based asset management web app for restaurant institutions, deployed to production and actively used by two restaurants in Singapore.',
      'Delivered the full stack within 3 months — React (TypeScript) frontend, NestJS backend, RESTful APIs, and AWS infrastructure (RDS, Lambda, EC2, API Gateway).',
    ],
    tech: ['React', 'TypeScript', 'NestJS', 'AWS', 'REST APIs'],
  },
];
