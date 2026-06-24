import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../ui/GlassCard';
import { cn } from '../../lib/utils';

/**
 * Glass‑styled card for a portfolio item.
 * Shows a title, description and optional thumbnail placeholder.
 */
export default function PortfolioCard({
  title,
  description,
  imageUrl,
}: {
  title: string;
  description: string;
  imageUrl?: string;
}) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="h-full">
      <GlassCard className={cn('h-full p-6 flex flex-col justify-between transition-shadow duration-300 hover:shadow-glass')}>
        {imageUrl && (
          <img src={imageUrl} alt={title} className="w-full h-48 object-cover rounded-md mb-4" />
        )}
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-foreground/80 flex-grow">{description}</p>
      </GlassCard>
    </motion.div>
  );
}
