import React from 'react';
import { Terminal, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 border-t border-glass-border mt-32 bg-[var(--color-bg)]/50 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-[var(--color-accent)]" />
            <span className="font-sans font-bold text-xl tracking-tighter">l33tl3g10n</span>
          </div>
          
          <div className="text-center md:text-left">
            <p className="font-mono text-gray-500 text-sm mb-2">
              Building the future, one line of code at a time.
            </p>
            <p className="font-mono text-[var(--color-accent)] text-xs uppercase tracking-widest">
              Legacy established 2024
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-glass-border text-center">
          <p className="font-mono text-gray-500 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} l33tl3g10n. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

