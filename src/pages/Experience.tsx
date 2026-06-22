import { motion } from 'framer-motion';
import { HiBriefcase } from 'react-icons/hi';

interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

const Experience = () => {
  const experiences: Experience[] = [
    {
      id: 3,
      title: 'Software Engineer',
      company: 'Visteon Corporation',
      location: 'Trivandrum, India',
      startDate: '2024-08',
      endDate: 'Present',
      description: [
        'Developing AI chatbot for OEM portal using LangChain, LangGraph, and AWS Bedrock with RAG-based SQL generation',
        'Built streaming chat API with Server-Sent Events and dynamic data visualization using TSX templates',
        'Created evaluation framework using Langfuse for regression testing across multiple AWS Bedrock LLMs',
        'Implemented guardrails to protect sensitive database schemas from end users',
      ],
      technologies: [
        'React',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'AWS',
        'Docker',
        'LangChain',
        'LangGraph',
        'Langfuse',
        'AWS Bedrock',
        'RAG',
      ],
    },
    {
      id: 2,
      title: 'Software Engineer Intern',
      company: 'Visteon Corporation',
      location: 'Trivandrum, India',
      startDate: '2024-01',
      endDate: '2024-06',
      description: [
        'Developed backend microservices and frontend portals for AllGo Android app store',
        'Built RESTful APIs used by In-Vehicle Infotainment systems in millions of vehicles',
        'Worked with automotive manufacturers including Skoda, Volkswagen, and Maruti Suzuki',
      ],
      technologies: [
        'React',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'REST APIs',
        'AWS',
        'Git',
        'Postman',
        'Tailwind CSS',
      ],
    },
    {
      id: 1,
      title: 'Software Engineer Intern',
      company: 'Homomorphic Software Pvt. Ltd.',
      location: 'Kochi, India',
      startDate: '2023-05',
      endDate: '2023-07',
      description: [
        'Built online asset management system with RESTful APIs',
        'Developed full-stack features using React, TypeScript, and Express',
        'Deployed on AWS using RDS, Lambda, EC2, and API Gateway',
      ],
      technologies: [
        'React',
        'JavaScript',
        'TypeScript',
        'Express',
        'PostgreSQL',
        'REST APIs',
        'AWS',
        'Git',
        'Postman',
        'Tailwind CSS',
      ],
    },
  ];

  // Calculate duration between two dates
  const calculateDuration = (start: string, end: string): string => {
    const startDate = new Date(start);
    const endDate = end === 'Present' ? new Date() : new Date(end);

    const months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth() + 1);

    if (months < 1) return '1 month';
    if (months === 1) return '1 month';
    if (months < 12) return `${months} months`;

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (remainingMonths === 0) {
      return years === 1 ? '1 year' : `${years} years`;
    }

    const yearText = years === 1 ? '1 year' : `${years} years`;
    const monthText =
      remainingMonths === 1 ? '1 month' : `${remainingMonths} months`;

    return `${yearText}, ${monthText}`;
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    if (dateString === 'Present') return 'Present';

    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="h-fit px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 md:mb-8 lg:mb-8"
        >
          <h1 className="mb-4 text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            My Experience
          </h1>
          <p className="text-xl text-text-secondary">
            A journey through my professional career
          </p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Timeline Line - Desktop Only */}
          <div className="absolute left-1/2 hidden h-full w-0.5 -translate-x-1/2 transform bg-primary-cyan/30 lg:block"></div>

          {/* Timeline Line - Mobile */}
          <div className="absolute left-2 top-0 h-full w-0.5 bg-primary-cyan/30 lg:hidden"></div>

          {/* Experience Items */}
          <div className="space-y-12 lg:space-y-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={'lg:pr-1/2 relative lg:text-right'}
              >
                {/* Timeline Dot - Desktop */}
                <div className="absolute left-1/2 top-0 hidden -translate-x-1/2 -translate-y-1 transform lg:block">
                  <div className="h-6 w-6 rounded-full border-4 border-background-dark bg-primary-cyan shadow-cyan-glow"></div>
                </div>

                {/* Timeline Dot - Mobile */}
                <div className="absolute left-2 top-0 -translate-x-1/2 transform lg:hidden">
                  <div className="h-4 w-4 rounded-full border-2 border-background-dark bg-primary-cyan"></div>
                </div>

                {/* Experience Card */}
                <div
                  className={`ml-8 lg:ml-0 ${
                    index % 2 === 0 ? 'lg:mr-64' : 'lg:ml-64'
                  }`}
                >
                  <div className="hover:shadow-cyan-glow/20 rounded-xl border border-ui-border bg-background-card p-6 shadow-card transition-all duration-300 hover:border-primary-cyan/50 md:p-8">
                    {/* Header */}
                    <div className="mb-4">
                      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                        <h3 className="text-2xl font-bold text-text-primary md:text-3xl">
                          {exp.title}
                        </h3>
                        <div className="text-left lg:text-right">
                          <span className="block whitespace-nowrap text-sm font-semibold text-primary-cyan md:text-base">
                            {formatDate(exp.startDate)} -{' '}
                            {formatDate(exp.endDate)}
                          </span>
                          <span className="text-sm text-text-muted lg:text-base">
                            {calculateDuration(exp.startDate, exp.endDate)}
                          </span>
                        </div>
                      </div>
                      <div className="mb-1 flex items-start gap-2 text-text-secondary">
                        <HiBriefcase className="mt-1 h-5 w-5 leading-6" />
                        <span className="text-lg font-medium">
                          {exp.company}
                        </span>
                      </div>
                      <p className="text-left text-text-muted">
                        {exp.location}
                      </p>
                    </div>

                    {/* Description */}
                    <ul className="mb-6 space-y-2">
                      {exp.description.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-text-secondary"
                        >
                          <span className="leading-6 text-primary-cyan">•</span>
                          <span className="text-left">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div>
                      <h4 className="mb-3 text-left text-sm font-semibold uppercase tracking-wide text-primary-cyan">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-primary-cyan/30 bg-ui-badge px-3 py-1 text-sm font-medium text-primary-cyan transition-colors hover:bg-primary-cyan/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;
