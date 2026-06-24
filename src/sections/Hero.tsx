import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import { cn } from '../lib/utils';
import { pageTransition } from '../animations/variants';

/**
 * Hero section used on the Home page.
 * Displays the main headline and sub‑copy with a glass‑card overlay on a gradient background.
 * The content is sourced from the extracted JSON (passed in as props).
 */
export default function Hero({
  title,
  tagline,
}: {
  title: string;
  tagline: string;
}) {
  return (
    <section
      className={cn(
        'relative flex min-h-[70vh] items-center justify-center overflow-hidden',
        'bg-gradient-to-br from-primary/20 to-background/30',
      )}
    >
      {/* Optional decorative particles could be added here later */}
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        className="max-w-2xl text-center"
      >
        <GlassCard className="p-10 backdrop-blur-2xl">
          <h1 className="text-5xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-lg text-foreground/80">{tagline}</p>
        </GlassCard>
      </motion.div>
    </section>
  );
}
