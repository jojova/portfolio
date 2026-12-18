export interface Skill {
  name: string;
  icon?: string; // react-icons import name
  iconColor?: string; // brand hex color
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'TypeScript', icon: 'SiTypescript', iconColor: '#3178C6' },
      { name: 'Python', icon: 'SiPython', iconColor: '#3776AB' },
      { name: 'SQL', icon: 'SiPostgresql', iconColor: '#4169E1' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: 'SiReact', iconColor: '#61DAFB' },
      { name: 'Microfrontends' },
      { name: 'Module Federation', icon: 'SiWebpack', iconColor: '#8DD6F9' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'NestJS', icon: 'SiNestjs', iconColor: '#E0234E' },
      { name: 'Node.js', icon: 'SiNodedotjs', iconColor: '#5FA04E' },
      { name: 'Express', icon: 'SiExpress', iconColor: '#9a9690' },
      { name: 'REST APIs' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: 'SiAmazonaws', iconColor: '#FF9900' },
      { name: 'Docker', icon: 'SiDocker', iconColor: '#2496ED' },
      { name: 'Jenkins', icon: 'SiJenkins', iconColor: '#D33833' },
      { name: 'GitLab' },
      { name: 'Linux' },
      { name: 'CI/CD', icon: 'SiGithubactions', iconColor: '#2088FF' },
    ],
  },
  {
    category: 'AI / ML',
    skills: [
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'AWS Bedrock', icon: 'SiAmazonaws', iconColor: '#FF9900' },
      { name: 'Langfuse' },
      { name: 'RAG' },
      { name: 'PyTorch' },
      { name: 'Hugging Face' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'SiPostgresql', iconColor: '#4169E1' },
      { name: 'pgvector' },
      { name: 'DynamoDB', icon: 'SiAmazondynamodb', iconColor: '#FF9900' },
    ],
  },
];
