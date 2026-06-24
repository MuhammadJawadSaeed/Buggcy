import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import { staggerChildren } from '../../animations/variants';

/**
 * Simple CSS‑based masonry layout using column‑gap.
 * Children will flow into columns, creating a Pinterest‑style layout.
 */
export default function MasonryGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={cn('flex w-full gap-4', className)}
      style={{ columnCount: 1, columnGap: '1rem' }}
      // Responsive column count via tailwind utilities could be added, but inline style works for demo
      variants={staggerChildren}
      initial="initial"
      animate="animate"
    >
      {React.Children.map(children, child => (
        <div style={{ breakInside: 'avoid', marginBottom: '1rem' }}>{child}</div>
      ))}
    </motion.div>
  );
}
