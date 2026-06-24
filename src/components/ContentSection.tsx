import React from 'react';
import GlassCard from '../ui/GlassCard';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { staggerChildren } from '../animations/variants';

/**
 * Wraps arbitrary content in a glass‑card with a staggered entrance.
 * Useful for rendering the generic `ContentRenderer` output while keeping the premium look.
 */
export default function ContentSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerChildren} initial="initial" animate="animate" className={cn('my-8', className)}>
      <GlassCard className="p-8 backdrop-blur-lg">
        {children}
      </GlassCard>
    </motion.div>
  );
}
