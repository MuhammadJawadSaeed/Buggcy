import React, { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { cn } from '../../lib/utils';

// Simple fade‑in animation for the layout wrapper
const layoutFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const navItems = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Services', to: '/services' },
  { name: 'Industries', to: '/industries' },
  { name: 'Why Buggcy', to: '/why-buggcy' },
  { name: 'Portfolio', to: '/portfolio' },
  { name: 'Blog', to: '/blog' },
  { name: 'Careers', to: '/careers' },
  { name: 'Contact', to: '/contact' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const controls = useAnimation();

  // Re‑run fade animation on route change
  useEffect(() => {
    controls.start('visible');
  }, [location.pathname, controls]);

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans">
      {/* Header */}
      <header className="glass fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md">
        <div className="text-2xl font-bold text-primary">Buggcy</div>
        <nav className="flex space-x-4">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200',
                location.pathname === item.to
                  ? 'text-primary underline underline-offset-4'
                  : 'text-foreground hover:text-primary',
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </header>

      {/* Main content wrapper – padded to avoid header overlap */}
      <motion.main
        className="pt-20 pb-12 px-4 max-w-7xl mx-auto"
        variants={layoutFade}
        initial="hidden"
        animate={controls}
        exit="hidden"
      >
        {children}
      </motion.main>

      {/* Footer */}
      <footer className="glass py-6 text-center mt-auto">
        <p className="text-sm text-foreground/70">
          © {new Date().getFullYear()} Buggcy. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
