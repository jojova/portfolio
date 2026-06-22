export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Redux', 'Microfrontends', 'Module Federation', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    category: 'Backend',
    skills: ['NestJS', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'Jenkins', 'CI/CD', 'Google Cloud'],
  },
  {
    category: 'AI / ML',
    skills: [
      'LangChain',
      'LangGraph',
      'AWS Bedrock',
      'Langfuse',
      'RAG',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'DynamoDB'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'Postman', 'VS Code'],
  },
];
