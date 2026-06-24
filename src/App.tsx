import React from 'react';
import { motion } from 'framer-motion';
import Layout from './components/layout/Layout';
import AppRouter from './router/AppRouter';
import { pageTransition } from './animations/variants';

/**
 * Root application component. Wraps routes with the shared Layout and applies a
 * page‑level motion transition.
 */
export default function App() {
  return (
    <Layout>
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen"
      >
        <AppRouter />
      </motion.div>
    </Layout>
  );
}
