import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Terminal, Home, Swords, Hammer, BookOpen, Users, Calendar } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { ThemeToggle } from './ThemeToggle';

function DockLink({ to, children, icon: Icon }: { to: string; children: React.ReactNode; icon: React.ElementType }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link
        to={to}
        className={cn(
          "relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
          isActive 
            ? "text-[var(--color-accent)] bg-[var(--color-accent)]/10" 
            : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
        )}
      >
        <Icon className="w-4 h-4" />
        <span className="hidden lg:inline">{children}</span>
      </Link>
      
      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="active-dock"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-accent)]"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.div>
  );
}

export function Navigation() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 20);
  });

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-100%", opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled && "sticky-nav"
        )}
      >
        {/* Backdrop blur background */}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl border-b border-white/5" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            
            {/* Logo - Left */}
            <Link
              to="/"
              className="flex items-center gap-2 group relative"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <Terminal className="w-5 h-5 text-[var(--color-accent)]" />
              </motion.div>
              <span className="font-mono font-semibold text-sm tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                L33tl3g10n
              </span>
              
              {/* Decorative dot */}
              <div className="absolute -top-1 -right-2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] opacity-60" />
            </Link>

            {/* Navigation Links - Center */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <DockLink to="/" icon={Home}>Home</DockLink>
                <DockLink to="/legion" icon={Swords}>Legion</DockLink>
                <DockLink to="/forge" icon={Hammer}>Forge</DockLink>
                <DockLink to="/codex" icon={BookOpen}>Codex</DockLink>
                <DockLink to="/arena" icon={Users}>Arena</DockLink>
                <DockLink to="/events" icon={Calendar}>Events</DockLink>
              </div>
            </div>

            {/* Theme Toggle - Right */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>

          </div>
        </div>
      </motion.nav>

      {/* Spacer */}
      <div className="h-14" />
    </>
  );
}