import { motion } from 'framer-motion';

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      // pt: top bar (56px mobile / 56px desktop), pb: bottom tab bar (64px mobile) + breathing room
      className="mx-auto max-w-5xl px-4 pt-16 pb-24 md:px-8 md:pt-24 md:pb-20"
    >
      {children}
    </motion.div>
  );
}
