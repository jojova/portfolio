// src/pages/Home.tsx (with animations)
import { motion } from 'framer-motion';

const Home = () => {
  const skills = {
    frontend: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    backend: ['NestJS', 'Node.js', 'PostgreSQL', 'REST APIs', 'GraphQL'],
    tools: ['Git', 'AWS', 'Postman', 'Docker', 'Jenkins'],
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="flex h-fit flex-col pt-20">
      {/* Hero Section */}
      <section className="flex flex-1 items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col items-center justify-evenly gap-12 lg:flex-row lg:gap-20">
            {/* Profile Picture */}
            <motion.div
              className="relative flex-shrink-0"
              variants={imageVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="relative">
                <img
                  src="src/assets/image.png"
                  alt="Profile Picture"
                  className="h-48 w-48 rounded-full border-4 border-primary-cyan object-cover shadow-cyan-glow md:h-64 md:w-64 lg:h-80 lg:w-80"
                />
                {/* Animated ring effect */}
                <div className="absolute inset-0 animate-pulse rounded-full border-4 border-primary-cyan opacity-50"></div>
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              className="text-center lg:text-left"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                variants={itemVariants}
                className="mb-4 text-4xl font-bold text-text-primary sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Joel John Varghese
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="mb-8 text-xl text-text-secondary sm:text-2xl md:text-3xl"
              >
                Software Engineer • Full Stack Web Developer
              </motion.p>

              {/* Skills Section */}
              <motion.div variants={itemVariants} className="mb-10 space-y-6">
                {/* Frontend Skills */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-cyan">
                    Frontend
                  </h3>
                  <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                    {skills.frontend.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                        className="cursor-default rounded-full border border-primary-cyan/30 bg-ui-badge px-4 py-2 text-sm font-medium text-primary-cyan transition-colors hover:bg-primary-cyan/10"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Backend Skills */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-cyan">
                    Backend
                  </h3>
                  <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                    {skills.backend.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + 1 }}
                        className="cursor-default rounded-full border border-primary-cyan/30 bg-ui-badge px-4 py-2 text-sm font-medium text-primary-cyan transition-colors hover:bg-primary-cyan/10"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Tools & Technologies */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-cyan">
                    Tools & Technologies
                  </h3>
                  <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                    {skills.tools.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + 1.5 }}
                        className="cursor-default rounded-full border border-primary-cyan/30 bg-ui-badge px-4 py-2 text-sm font-medium text-primary-cyan transition-colors hover:bg-primary-cyan/10"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
