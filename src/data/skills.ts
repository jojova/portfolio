export interface Skill {
  name: string;
  icon?: string; // react-icons import name
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'TypeScript', icon: 'SiTypescript' },
      { name: 'Python', icon: 'SiPython' },
      { name: 'SQL', icon: 'SiPostgresql' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Microfrontends' },
      { name: 'Module Federation', icon: 'SiWebpack' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'NestJS', icon: 'SiNestjs' },
      { name: 'Node.js', icon: 'SiNodedotjs' },
      { name: 'Express', icon: 'SiExpress' },
      { name: 'REST APIs' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: 'SiAmazonaws' },
      { name: 'Docker', icon: 'SiDocker' },
      { name: 'Jenkins', icon: 'SiJenkins' },
      { name: 'CI/CD', icon: 'SiGithubactions' },
    ],
  },
  {
    category: 'AI / ML',
    skills: [
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'AWS Bedrock', icon: 'SiAmazonaws' },
      { name: 'Langfuse' },
      { name: 'RAG' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'SiPostgresql' },
      { name: 'DynamoDB', icon: 'SiAmazondynamodb' },
    ],
  },
];
