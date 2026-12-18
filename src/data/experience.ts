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
    company: 'Karlsruhe Institute of Technology (KIT)',
    role: 'Praktikum: Speech Translation',
    location: 'Karlsruhe, Germany',
    startDate: '2026-10',
    endDate: null,
    description: [
      'Built and evaluated cascaded (**Whisper + NLLB-200**) and end-to-end (**SALMONN-7B with LoRA**) English-to-German speech translation models on **bwUniCluster 3.0** using **PyTorch** and **Hugging Face**.',
    ],
    tech: ['PyTorch', 'Hugging Face', 'Whisper', 'NLLB-200', 'SALMONN-7B', 'LoRA'],
  },
  {
    company: 'Visteon Corporation',
    role: 'Software Engineer (Promoted to Software Engineer II)',
    location: 'Trivandrum, India',
    startDate: '2024-08',
    endDate: '2026-09',
    description: [
      'Built **backend APIs** and the **OEM admin dashboard** for AllGo, letting automakers configure vehicle models, variants, and country-specific app releases for **2.2M+ users**.',
      'Created an **AI chatbot** with **LangChain**, **LangGraph**, and **AWS Bedrock** that turns plain-English questions into **SQL via RAG**, renders tables or charts, and enforces content **guardrails**.',
      'Built an **LLM evaluation framework** with **Langfuse** and **LLM-as-a-Judge** to track quality, **TTFT latency**, and cost, cutting inference spend by **~90%**.',
      'Automated microservice CI/CD across dev, QA, stage, and prod with **Jenkins** and **Docker**, and built an **automated changelog stage (GitLab APIs)** exporting release-audit Excel sheets on merge.',
      'Revamped **Developer Portal v2** to streamline third-party developer onboarding and new OEM partnerships.',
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
      'GitLab',
    ],
  },
  {
    company: 'Visteon Corporation',
    role: 'Software Engineer Intern',
    location: 'Trivandrum, India',
    startDate: '2024-01',
    endDate: '2024-06',
    description: [
      'Cut AllGo App Store API latency **under 250 ms** using **caching**, **PostgreSQL indexing**, and **connection pooling**.',
      'Built the **Admin Portal PoC** for AllGo in **React** and **TypeScript** to track third-party app performance across OEMs and vehicle models.',
      'Implemented **OEM configuration** workflows and **reporting views** for platform-wide app metrics.',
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
      'Built **Bootstrap**, a **QR-code asset management** web app deployed to production and actively used by **two restaurants in Singapore**.',
      'Shipped the **full stack in 3 months** with a **React** frontend, **NestJS** APIs, and **AWS** infrastructure (**RDS**, **Lambda**, **EC2**, **API Gateway**).',
    ],
    tech: ['React', 'TypeScript', 'NestJS', 'AWS', 'REST APIs'],
  },
];
