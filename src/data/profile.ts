export const profile = {
  name: 'Joel John Varghese',
  avatarPlaceholder:
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDABIMDhAOCxIQDxAUExIVGy0dGxkZGzcoKiEtQjpFREA6Pz5IUWhYSE1iTj4/WntcYmtvdHZ0RleAiX9xiGhydHD/2wBDARMUFBsYGzUdHTVwSz9LcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHD/wAARCAAYABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDfnlEMLyMOEQsePQVySa3rU+biNMQg5wsQIArrLhDJFIgwSyEDPTkVzWmo6K8e+VFiwGUNxnvxSk7FRjc39LvPttnDcbAhfqMdwcUU+yiEFvFEowFHAoqiCV95XdGm7jj0rJttKne7lmlQpuO4qT0Ppx1oopuKe402tjajiJVMRlDwCvXH40UUUMR//9k=',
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
