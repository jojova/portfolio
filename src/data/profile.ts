export const profile = {
  name: 'Joel John Varghese',
  role: 'Full-Stack Engineer · Backend APIs, cloud infrastructure, and AI systems',
  bio: [
    'Previously Software Engineer II at Visteon, working on AllGo, an Android Automotive OS app store shipped to Volkswagen, Škoda, Maruti Suzuki, Mitsubishi, and Renault. Built backend APIs and portals used across both OEM teams and in-vehicle infotainment systems.',
    'Recently focused on applied AI systems: natural language to SQL, RAG search, and an LLM evaluation framework that cut inference costs by ~90%. Co-authored a 2025 Nature Portfolio paper studying how LLMs influence academic writing style across languages.',
  ],
  highlights: [
    { label: 'Users on platform', value: '2.2M+' },
    { label: 'GATE CS 2024', value: '90th percentile' },
    { label: 'Co-authored, Nature Portfolio', value: 'Published 2025' },
    { label: 'B.Tech CS, CUSAT', value: '2024' },
  ],
  meta: [
    { label: 'Studying', value: 'M.Sc. Computer Science, KIT' },
    { label: 'Availability', value: '20 hrs/week during semester, full-time in breaks' },
    { label: 'Previously', value: 'Software Engineer II at Visteon' },
    {
      label: 'Published',
      value: 'Co-author in Nature Portfolio (2025)',
      href: 'https://doi.org/10.1057/s41599-025-05484-6',
    },
  ] as { label: string; value: string; href?: string }[],
  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/joeljohnvarghese1',
      icon: 'FaLinkedin' as const,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/jojova',
      icon: 'FaGithub' as const,
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/j0j0v4',
      icon: 'SiLeetcode' as const,
    },
  ],
} as const;
