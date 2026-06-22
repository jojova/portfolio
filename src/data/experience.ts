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
    role: 'Software Engineer',
    location: 'Trivandrum, India',
    startDate: '2024-08',
    endDate: null,
    description: [
      'Built an AI chatbot using LangChain and streaming APIs for real-time vehicle diagnostics assistance.',
      'Developed and maintained internal admin portals with NestJS and React.',
      'Integrated REST APIs consumed by cross-functional teams across the organisation.',
    ],
    tech: ['React', 'NestJS', 'TypeScript', 'LangChain', 'PostgreSQL', 'AWS'],
  },
  {
    company: 'Visteon Corporation',
    role: 'Software Engineer Intern',
    location: 'Trivandrum, India',
    startDate: '2024-01',
    endDate: '2024-06',
    description: [
      'Built admin portal features for internal tooling used by 200+ employees.',
      'Designed and implemented REST API endpoints with NestJS.',
      'Wrote unit and integration tests improving code coverage by 20%.',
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
      'Developed asset management features for a B2B SaaS platform.',
      'Built responsive UI components with React and integrated them with backend APIs.',
    ],
    tech: ['React', 'JavaScript', 'REST APIs', 'CSS'],
  },
];
