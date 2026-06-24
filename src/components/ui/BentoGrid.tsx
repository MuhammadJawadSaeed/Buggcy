import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import { staggerChildren } from '../../animations/variants';

/**
 * A responsive bento‑grid layout.
 * Children are placed in a CSS grid that adapts from 1 column on mobile
 * to up to 3 columns on large screens. Each child receives a staggered
 * entrance animation for a premium feel.
 */
export default function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-3', className)}
      variants={staggerChildren}
      initial="initial"
      animate="animate"
    >
      {children}
    </motion.div>
  );
}
