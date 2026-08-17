'use client';

import { motion } from 'framer-motion';

const BAR_COUNT = 13;

export default function CageDivider() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="cage-divider"
      role="separator"
      aria-hidden="true"
    >
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <span key={i} />
      ))}
    </motion.div>
  );
}
