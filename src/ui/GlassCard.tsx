import React, { ReactNode } from 'react';
import { cn } from '../lib/utils';

/**
 * Reusable glass‑morphism card.
 * Applies a semi‑transparent backdrop, blur, rounded corners and an optional hover glow.
 */
export default function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'glass bg-glass backdrop-blur-md rounded-xl border border-white/10 p-6 transition-all duration-300 hover:shadow-glass hover:scale-[1.02]',
        className,
      )}
    >
      {children}
    </div>
  );
}
