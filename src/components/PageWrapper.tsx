import { motion } from 'framer-motion';

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mx-auto max-w-5xl px-5 pt-16 pb-20 md:px-8 md:pt-20 md:pb-8"
    >
      {children}
    </motion.div>
  );
}
