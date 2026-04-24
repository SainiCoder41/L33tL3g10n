import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Globe, Shield, ExternalLink } from 'lucide-react';

const CATEGORIES = [
  {
    title: 'AI/ML',
    description: 'Master the algorithms that power the future. From neural networks to deep learning.',
    icon: Brain,
    link: 'https://drive.google.com/drive/folders/ai-ml-placeholder',
    color: '#00FF41'
  },
  {
    title: 'Python',
    description: 'The Swiss Army knife of programming. Automation, data science, and backend mastery.',
    icon: Code,
    link: 'https://drive.google.com/drive/folders/python-placeholder',
    color: '#3776AB'
  },
  {
    title: 'Web Development',
    description: 'Build the modern web. React, Next.js, and cutting-edge frontend architectures.',
    icon: Globe,
    link: 'https://drive.google.com/drive/folders/web-dev-placeholder',
    color: '#61DAFB'
  },
  {
    title: 'Cybersecurity',
    description: 'Defend the digital realm. Penetration testing, cryptography, and network security.',
    icon: Shield,
    link: 'https://drive.google.com/drive/folders/cybersec-placeholder',
    color: '#FF00C1'
  }
];

export function Codex() {
  return (
    <section className="relative py-32 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto overflow-hidden min-h-screen">
      <div className="relative z-10 mb-24">
        <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tight mb-4">
          The Codex
        </h1>
        <p className="font-mono text-gray-400 text-base md:text-lg max-w-2xl">
          Our sacred library of knowledge. Curated resources, study materials, and guides for every discipline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {CATEGORIES.map((category, index) => (
          <motion.a
            key={category.title}
            href={category.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative bg-glass border border-glass-border rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:border-[var(--color-accent)]/50"
          >
            {/* Background Glow */}
            <div 
              className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-3xl"
              style={{ backgroundColor: category.color }}
            />

            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-6 p-4 rounded-2xl bg-black/20 w-fit border border-glass-border group-hover:border-[var(--color-accent)]/30 transition-colors">
                <category.icon className="w-8 h-8" style={{ color: category.color }} />
              </div>
              
              <h3 className="text-3xl font-sans font-bold mb-4 text-text group-hover:text-[var(--color-accent)] transition-colors">
                {category.title}
              </h3>
              
              <p className="font-mono text-gray-400 text-sm mb-8 leading-relaxed flex-grow">
                {category.description}
              </p>

              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                Access Repository <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-pattern opacity-5 pointer-events-none" />
    </section>
  );
}

