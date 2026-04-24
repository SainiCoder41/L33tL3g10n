import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useAnimation } from 'motion/react';
import { Terminal, Code, Cpu, Users } from 'lucide-react';

interface CounterProps {
  end: number;
  duration?: number;
}

function AnimatedCounter({ end, duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export function LiveActivityCounter() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text">
          Live Activity
        </h2>
        <p className="font-mono text-gray-500 text-sm md:text-base">
          Real-time metrics from the legion's network.
        </p>
      </div>

      <motion.div
        ref={containerRef}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Large Bento Box */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 md:row-span-2 bg-glass border border-glass-border rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <Terminal className="w-8 h-8 text-[var(--color-accent)] mb-6" />
            <h3 className="text-xl font-sans font-semibold mb-2 text-text">Lines of Code Deployed</h3>
            <p className="font-mono text-gray-500 text-sm mb-12">Across all open-source projects this semester.</p>
          </div>
          <div className="relative z-10 text-6xl md:text-8xl font-sans font-extrabold tracking-tighter text-[var(--color-accent)]">
            <AnimatedCounter end={1337420} duration={2.5} />
          </div>
        </motion.div>

        {/* Small Bento Box 1 */}
        <motion.div
          variants={itemVariants}
          className="bg-glass border border-glass-border rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <Users className="w-6 h-6 text-blue-500 mb-4" />
            <h3 className="text-lg font-sans font-semibold mb-2 text-text">Active Members</h3>
          </div>
          <div className="relative z-10 text-4xl font-sans font-bold tracking-tighter text-text">
            <AnimatedCounter end={70} duration={2} />
          </div>
        </motion.div>

        {/* Small Bento Box 2 */}
        <motion.div
          variants={itemVariants}
          className="bg-glass border border-glass-border rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <Code className="w-6 h-6 text-purple-500 mb-4" />
            <h3 className="text-lg font-sans font-semibold mb-2 text-text">Events Conducted</h3>
          </div>
          <div className="relative z-10 text-4xl font-sans font-bold tracking-tighter text-text">
            <AnimatedCounter end={20} duration={2} />
          </div>
        </motion.div>
        
        {/* Wide Bento Box */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-3 bg-glass border border-glass-border rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 flex items-center gap-4 mb-6 md:mb-0">
            <Cpu className="w-8 h-8 text-orange-500" />
            <div>
              <h3 className="text-xl font-sans font-semibold text-text">Compute Hours</h3>
              <p className="font-mono text-gray-500 text-sm">Server uptime & model training.</p>
            </div>
          </div>
          <div className="relative z-10 text-5xl font-sans font-bold tracking-tighter text-orange-500">
            <AnimatedCounter end={8900} duration={2} />
            <span className="text-2xl ml-2 text-gray-500">hrs</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

