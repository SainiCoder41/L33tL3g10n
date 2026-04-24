import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MagneticButton } from './MagneticButton';
import { Terminal, ChevronDown } from 'lucide-react';
import { VideoText } from './magicui/VideoText';

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg">
      {/* Interactive Grid Background */}
      <motion.div
        className="absolute inset-0 bg-grid-pattern opacity-30"
        animate={{
          x: mousePosition.x * -50,
          y: mousePosition.y * -50,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-glass-border bg-glass backdrop-blur-md"
        >
          <Terminal className="w-4 h-4 text-[#00FF41]" />
          <span className="font-mono text-xs text-gray-400 tracking-wider uppercase">System Initialized</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, type: 'spring' }}
          className="w-full h-32 md:h-48 lg:h-64 mb-6"
        >
          <VideoText
            src="https://cdn.pixabay.com/video/2020/03/16/33614-396245052_large.mp4"
            fontSize={12}
            fontWeight={900}
            className="font-sans"
          >
            l33tl3g10n
          </VideoText>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-mono text-gray-400 text-sm md:text-base max-w-xl mb-12 leading-relaxed"
        >
          We are the architects of the digital frontier. A collective of elite programmers, 
          hackers, and creators pushing the boundaries of what's possible.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <MagneticButton>Join the Legion</MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="w-6 h-6 text-gray-500" />
      </motion.div>
    </section>
  );
}
