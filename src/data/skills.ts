export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Backend',
    skills: ['NestJS', 'Node.js', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'AWS', 'Docker', 'Postman', 'Jenkins'],
  },
];
