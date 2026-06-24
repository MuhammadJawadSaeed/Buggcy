import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../ui/GlassCard';
import { cn } from '../../lib/utils';

/**
 * Simple glass‑styled card for a service feature.
 * Receives a title and description and applies a subtle hover lift.
 */
export default function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="h-full">
      <GlassCard className={cn('h-full p-6 flex flex-col justify-between transition-shadow duration-300 hover:shadow-glass')}>
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-foreground/80 flex-grow">{description}</p>
      </GlassCard>
    </motion.div>
  );
}
