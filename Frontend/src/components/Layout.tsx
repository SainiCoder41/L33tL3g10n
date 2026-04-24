import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export function Layout() {
  useSmoothScroll();
  const location = useLocation();

  return (
    <div className="bg-[var(--color-bg)] min-h-screen text-[var(--color-text)] selection:bg-[var(--color-accent)] selection:text-black flex flex-col transition-colors duration-300">
      <Navigation />
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}


