// src/pages/Projects.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiExternalLink } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects: Project[] = [
    {
      id: 1,
      title: 'ProjectFlow Pro',
      shortDescription:
        'A comprehensive project management dashboard for agile teams',
      fullDescription:
        'ProjectFlow Pro is a full-featured project management application built with modern technologies. It includes real-time collaboration, task tracking, sprint planning, and analytics. The application handles complex state management and provides a seamless user experience with responsive design.',
      images: [
        '/projects/projectflow-1.jpg',
        '/projects/projectflow-2.jpg',
        '/projects/projectflow-3.jpg',
      ],
      technologies: [
        'React',
        'TypeScript',
        'NestJS',
        'PostgreSQL',
        'AWS',
        'Socket.io',
      ],
      githubUrl: 'https://github.com/yourusername/projectflow',
      liveUrl: 'https://projectflow-demo.com',
      featured: true,
    },
    {
      id: 2,
      title: 'Social Media Analytics Platform',
      shortDescription:
        'Real-time analytics dashboard for social media metrics',
      fullDescription:
        'An advanced analytics platform that aggregates data from multiple social media sources. Features include real-time monitoring, custom reports, sentiment analysis, and automated insights. Built with scalability in mind to handle millions of data points.',
      images: [
        '/projects/social-analytics-1.jpg',
        '/projects/social-analytics-2.jpg',
      ],
      technologies: [
        'React',
        'D3.js',
        'Node.js',
        'MongoDB',
        'Redis',
        'Tailwind CSS',
      ],
      githubUrl: 'https://github.com/yourusername/social-analytics',
      liveUrl: 'https://social-analytics-demo.com',
    },
    {
      id: 3,
      title: 'Smart Retailer Platform',
      shortDescription: 'Inventory management system with AI-powered insights',
      fullDescription:
        'Smart Retailer is an intelligent inventory management system designed for retail businesses. It features automated stock predictions, supplier management, sales analytics, and integration with popular e-commerce platforms. The AI engine helps businesses optimize their inventory levels.',
      images: [
        '/projects/smart-retailer-1.jpg',
        '/projects/smart-retailer-2.jpg',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Python',
        'FastAPI',
        'PostgreSQL',
        'Docker',
      ],
      githubUrl: 'https://github.com/yourusername/smart-retailer',
      liveUrl: 'https://smart-retailer-demo.com',
    },
    {
      id: 4,
      title: 'E-Commerce Babytics API',
      shortDescription: 'High-performance REST API for e-commerce operations',
      fullDescription:
        'A robust and scalable REST API built for e-commerce platforms. Handles product management, order processing, payment integration, user authentication, and more. Designed with microservices architecture for high availability and performance.',
      images: ['/projects/ecommerce-api-1.jpg'],
      technologies: [
        'NestJS',
        'PostgreSQL',
        'Redis',
        'Stripe',
        'JWT',
        'Docker',
      ],
      githubUrl: 'https://github.com/yourusername/ecommerce-api',
      liveUrl: 'https://api-docs-demo.com',
    },
  ];

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'unset'; // Restore scroll
  };

  const nextImage = () => {
    if (
      selectedProject &&
      currentImageIndex < selectedProject.images.length - 1
    ) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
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
          className="mb-8"
        >
          <h1 className="text-text-primary mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
            My Projects
          </h1>
          <p className="text-text-secondary text-xl">
            Explore my recent work and side projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-background-card border-ui-border shadow-card hover:shadow-cyan-glow/20 hover:border-primary-cyan/50 group cursor-pointer overflow-hidden rounded-xl border transition-all duration-300"
              onClick={() => openModal(project)}
            >
              {/* Project Image */}
              <div className="bg-background-slate relative h-48 overflow-hidden md:h-56">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback for missing images
                    e.currentTarget.src =
                      'https://via.placeholder.com/400x300/1e1e2e/00D9FF?text=' +
                      project.title;
                  }}
                />
                {project.featured && (
                  <div className="bg-primary-cyan text-background-darkest absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold">
                    FEATURED
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-text-primary group-hover:text-primary-cyan mb-2 text-xl font-bold transition-colors md:text-2xl">
                  {project.title}
                </h3>
                <p className="text-text-secondary mb-4 line-clamp-2">
                  {project.shortDescription}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="bg-ui-badge text-primary-cyan border-primary-cyan/30 rounded-full border px-2 py-1 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-ui-badge text-primary-cyan border-primary-cyan/30 rounded-full border px-2 py-1 text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="bg-background-card border-primary-cyan shadow-cyan-glow-lg max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border-2"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-background-card border-ui-border sticky top-0 z-10 flex items-center justify-between border-b p-4 md:p-6">
                <h2 className="text-text-primary text-2xl font-bold md:text-3xl">
                  {selectedProject.title}
                </h2>
                <button
                  onClick={closeModal}
                  className="border-primary-cyan/30 text-primary-cyan hover:bg-primary-cyan hover:text-background-darkest flex h-10 w-10 items-center justify-center rounded-full border transition-all"
                  aria-label="Close modal"
                >
                  <HiX className="h-6 w-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="space-y-6 p-4 md:p-6">
                {/* Image Carousel */}
                <div className="relative">
                  <div className="bg-background-slate relative h-64 overflow-hidden rounded-xl md:h-96">
                    <img
                      src={selectedProject.images[currentImageIndex]}
                      alt={`${selectedProject.title} screenshot ${currentImageIndex + 1}`}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://via.placeholder.com/800x600/1e1e2e/00D9FF?text=' +
                          selectedProject.title;
                      }}
                    />

                    {/* Navigation Arrows */}
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          disabled={currentImageIndex === 0}
                          className="bg-background-card/80 border-primary-cyan/30 text-primary-cyan hover:bg-primary-cyan hover:text-background-darkest absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 transform items-center justify-center rounded-full border transition-all disabled:cursor-not-allowed disabled:opacity-30"
                          aria-label="Previous image"
                        >
                          ←
                        </button>
                        <button
                          onClick={nextImage}
                          disabled={
                            currentImageIndex ===
                            selectedProject.images.length - 1
                          }
                          className="bg-background-card/80 border-primary-cyan/30 text-primary-cyan hover:bg-primary-cyan hover:text-background-darkest absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 transform items-center justify-center rounded-full border transition-all disabled:cursor-not-allowed disabled:opacity-30"
                          aria-label="Next image"
                        >
                          →
                        </button>
                      </>
                    )}
                  </div>

                  {/* Image Indicators */}
                  {selectedProject.images.length > 1 && (
                    <div className="mt-4 flex justify-center gap-2">
                      {selectedProject.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`h-2 w-2 rounded-full transition-all ${
                            index === currentImageIndex
                              ? 'bg-primary-cyan w-8'
                              : 'bg-ui-border hover:bg-primary-cyan/50'
                          }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-primary-cyan mb-3 text-lg font-semibold uppercase tracking-wide">
                    About This Project
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {/* Technologies */}
                <div>
                  <h3 className="text-primary-cyan mb-3 text-lg font-semibold uppercase tracking-wide">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-ui-badge text-primary-cyan border-primary-cyan/30 rounded-full border px-4 py-2 text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-cyan text-background-darkest hover:bg-primary-cyan/90 shadow-cyan-glow hover:shadow-cyan-glow-lg flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-all"
                  >
                    <HiExternalLink className="h-5 w-5" />
                    View Demo
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-primary-cyan text-primary-cyan hover:bg-primary-cyan hover:text-background-darkest flex flex-1 items-center justify-center gap-2 rounded-lg border-2 bg-transparent px-6 py-3 font-semibold transition-all"
                  >
                    <FaGithub className="h-5 w-5" />
                    View GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
