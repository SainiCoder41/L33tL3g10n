import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LiveActivityCounter } from '../components/LiveActivityCounter';
import { Terminal, ChevronRight, Calendar } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { VideoText } from '../components/magicui/VideoText';

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="font-mono text-[var(--color-accent)]">
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
      >
        _
      </motion.span>
    </span>
  );
}

export function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--color-bg)_100%)] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-2xl bg-black/80 border border-glass-border rounded-lg p-4 mb-8 text-left shadow-[0_0_30px_rgba(0,255,65,0.1)]"
          >
            <div className="flex items-center gap-2 mb-2 border-b border-glass-border pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 font-mono text-xs text-gray-500">root@l33tl3g10n:~</span>
            </div>
            <div className="font-mono text-sm md:text-base text-gray-300 min-h-[60px]">
              <span className="text-blue-400">guest</span>@<span className="text-purple-400">l33tl3g10n</span>:~$ <TypewriterText text="./init_protocol.sh --force" />
            </div>
          </motion.div>

       <div className="relative h-[200px] w-full overflow-hidden flex items-center justify-center">
  <VideoText src="https://cdn.magicui.design/ocean-small.webm">
    L33tl3g10n
  </VideoText>
</div>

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
            <a
            href="https://chat.whatsapp.com/JmEpTf8jURlG17aBGG8IjI"
            target="_blanck">
            <MagneticButton>Join the Legion</MagneticButton>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Live Activity Counter */}
      <LiveActivityCounter />

      {/* Next Event Widget */}
      <section className="py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative group rounded-3xl overflow-hidden bg-glass border border-glass-border p-1"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
          <div className="relative bg-[var(--color-bg)] rounded-[22px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 z-10 border border-glass-border group-hover:border-[var(--color-accent)]/50 transition-colors duration-500 shadow-[0_0_0_rgba(0,255,65,0)] group-hover:shadow-[0_0_30px_rgba(0,255,65,0.2)]">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] font-mono text-xs uppercase tracking-wider border border-[var(--color-accent)]/20">
                  Upcoming Event
                </span>
                <span className="flex items-center gap-2 text-gray-400 font-mono text-sm">
                  <Calendar className="w-4 h-4" />
                  April 10-2026
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4 text-text">Tech Decoded Challenge</h2>
              <p className="text-gray-400 font-mono text-sm md:text-base max-w-2xl">
                A intensive hackathon focused on reverse engineering, algorithmic optimization, and building robust distributed systems.
              </p>
            </div>
            <div className="flex-shrink-0">
            <a 
  href="https://forms.gle/4TURDnfakYbECFYL8" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <button className="flex items-center gap-2 px-6 py-3 bg-text text-bg font-mono font-bold uppercase tracking-wider hover:bg-[var(--color-accent)] transition-colors rounded-none">
    Register Now 
    <ChevronRight className="w-5 h-5" />
  </button>
</a>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}


