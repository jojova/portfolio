export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['TypeScript', 'Python', 'SQL'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Microfrontends', 'Module Federation'],
  },
  {
    category: 'Backend',
    skills: ['NestJS', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'Jenkins', 'CI/CD'],
  },
  {
    category: 'AI / ML',
    skills: ['LangChain', 'LangGraph', 'AWS Bedrock', 'Langfuse', 'RAG'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'DynamoDB'],
  },
];
