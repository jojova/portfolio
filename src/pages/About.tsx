import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const About = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (replace with your actual API call)
    try {
      // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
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

  return (
    <div className="h-fit px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pt-20">
      <motion.div
        className="mx-auto max-w-7xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: About Me */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-text-primary md:text-5xl lg:mb-8">
                About Me
              </h1>
              <div className="space-y-4 text-lg leading-relaxed text-text-secondary">
                <p>
                  I'm Joel, a passionate Full Stack Developer driven by the
                  desire to build impactful visions. With expertise in modern
                  frameworks and problem mindset, I transform ideas into
                  seamless digital experiences.
                </p>
                <p>
                  My journey in software development has been fueled by
                  curiosity and a commitment to continuous learning. I
                  specialize in building scalable web applications using
                  cutting-edge technologies like React, TypeScript, NestJS, and
                  PostgreSQL.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new
                  technologies, contributing to open-source projects, or sharing
                  my knowledge with the developer community. I believe in
                  writing clean, maintainable code and creating solutions that
                  make a real difference.
                </p>
              </div>
            </div>

            {/* Send Message Button (Mobile/Desktop) */}
            <div className="lg:hidden">
              <a
                href="#contact-form"
                className="inline-block rounded-full border-2 border-primary-cyan bg-transparent px-8 py-3 font-semibold text-primary-cyan shadow-cyan-glow transition-all hover:bg-primary-cyan hover:text-background-darkest hover:shadow-cyan-glow-lg"
              >
                Send Message
              </a>
            </div>

            <div className="hidden lg:block">
              <button
                onClick={() => document.getElementById('name-input')?.focus()}
                className="rounded-full border-2 border-primary-cyan bg-transparent px-8 py-3 font-semibold text-primary-cyan shadow-cyan-glow transition-all hover:bg-primary-cyan hover:text-background-darkest hover:shadow-cyan-glow-lg"
              >
                Send Message
              </button>
            </div>
          </motion.div>

          {/* Right Column: Get In Touch */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h2 className="mb-4 text-4xl font-bold text-text-primary md:text-5xl lg:mb-8">
                Get In Touch
              </h2>

              {/* Contact Information */}
              <div className="mb-4 space-y-4 lg:mb-8">
                <a
                  href="https://linkedin.com/in/joeljohnvarghese1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-text-secondary transition-colors hover:text-primary-cyan"
                >
                  <FaLinkedin className="h-6 w-6 text-primary-cyan" />
                  <span className="group-hover:underline">
                    LinkedIn: /joeljohnvarghese1
                  </span>
                </a>

                <a
                  href="https://github.com/jojova"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-text-secondary transition-colors hover:text-primary-cyan"
                >
                  <FaGithub className="h-6 w-6 text-primary-cyan" />
                  <span className="group-hover:underline">GitHub: /jojova</span>
                </a>
              </div>

              {/* Contact Form */}
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                className="space-y-2 lg:space-y-4"
              >
                {/* Name Input */}
                <div>
                  <label htmlFor="name-input" className="sr-only">
                    Name
                  </label>
                  <div className="relative">
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name"
                      required
                      className="w-full rounded-lg border border-ui-border bg-background-card px-4 py-3 text-text-primary placeholder-text-muted transition-colors focus:border-primary-cyan focus:outline-none focus:ring-1 focus:ring-primary-cyan"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="email-input" className="sr-only">
                    Email
                  </label>
                  <div className="relative">
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email: user@example.com"
                      required
                      className="w-full rounded-lg border border-ui-border bg-background-card px-4 py-3 text-text-primary placeholder-text-muted transition-colors focus:border-primary-cyan focus:outline-none focus:ring-1 focus:ring-primary-cyan"
                    />
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label htmlFor="message-input" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    rows={6}
                    required
                    className="w-full resize-none rounded-lg border border-ui-border bg-background-card px-4 py-3 text-text-primary placeholder-text-muted transition-colors focus:border-primary-cyan focus:outline-none focus:ring-1 focus:ring-primary-cyan"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full rounded-lg bg-primary-cyan px-8 py-3 font-semibold text-background-darkest shadow-cyan-glow transition-all hover:bg-primary-cyan/90 hover:shadow-cyan-glow-lg disabled:cursor-not-allowed disabled:opacity-50 ${
                    isSubmitting ? 'animate-pulse' : ''
                  }`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-green-400"
                  >
                    ✓ Message sent successfully!
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-red-400"
                  >
                    ✗ Failed to send message. Please try again.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
