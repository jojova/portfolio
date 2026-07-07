export const profile = {
  name: 'Joel John Varghese',
  role: 'Full-Stack Engineer · Backend APIs, cloud infrastructure, and AI systems',
  bio: [
    "Full-stack engineer at Visteon, building AllGo — an Android Automotive OS app store shipped to Volkswagen, Škoda, Maruti Suzuki, Mitsubishi, and Renault. APIs I've built power both OEM web portals and in-vehicle infotainment systems.",
    "Lately focused on AI systems: natural language to SQL, RAG-based search, and an LLM evaluation framework that cut inference costs by ~90%. Co-authored a published paper on how LLMs are driving convergence in academic writing style across cultures and languages.",
  ],
  highlights: [
    { label: 'Users on platform', value: '2.2M+' },
    { label: 'GATE CS 2024', value: '90th percentile' },
    { label: 'Co-authored, Nature Portfolio', value: 'Published 2025' },
    { label: 'B.Tech CS, CUSAT', value: '2024' },
  ],
  meta: [
    { label: 'Currently', value: 'Software Engineer at Visteon Corporation' },
    { label: 'Building', value: 'AllGo — Android Automotive OS app store for OEMs' },
    { label: 'Education', value: 'B.Tech Computer Science, CUSAT · 2024' },
  ],
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/jojova',
      icon: 'FaGithub' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/joeljohnvarghese1',
      icon: 'FaLinkedin' as const,
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/j0j0v4',
      icon: 'SiLeetcode' as const,
    },
  ],
  resumeUrl:
    'https://drive.google.com/file/d/1cRt6V5Gb_Bsxae5zRoMCqeUh9gTGNh1n/view?usp=sharing',
} as const;
