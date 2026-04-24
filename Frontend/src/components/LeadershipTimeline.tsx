import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const LEADERSHIP_DATA = [
  {
    year: '2025-2026',
    members: [
      { name: 'Alice Chen', role: 'President', photo: 'https://picsum.photos/seed/alice/400/400' },
      { name: 'Bob Smith', role: 'VP of Engineering', photo: 'https://picsum.photos/seed/bob/400/400' },
      { name: 'Charlie Davis', role: 'Head of Design', photo: 'https://picsum.photos/seed/charlie/400/400' },
    ]
  },
  {
    year: '2024-2025',
    members: [
      { name: 'Diana Prince', role: 'President', photo: 'https://picsum.photos/seed/diana/400/400' },
      { name: 'Evan Wright', role: 'VP of Events', photo: 'https://picsum.photos/seed/evan/400/400' },
    ]
  },
  {
    year: '2023-2024',
    members: [
      { name: 'Fiona Gallagher', role: 'President', photo: 'https://picsum.photos/seed/fiona/400/400' },
      { name: 'George Harrison', role: 'Tech Lead', photo: 'https://picsum.photos/seed/george/400/400' },
      { name: 'Hannah Abbott', role: 'Community Manager', photo: 'https://picsum.photos/seed/hannah/400/400' },
    ]
  }
];

export function LeadershipTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className="relative py-32 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto overflow-hidden">
      {/* Parallax Ghost Text */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-0 left-0 text-[15vw] font-sans font-extrabold text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0"
      >
        L3G10N LEADERS
      </motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-0 right-0 text-[15vw] font-sans font-extrabold text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0"
      >
        HALL OF FAME
      </motion.div>

      <div className="relative z-10 mb-24">
        <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4">
          Leadership Timeline
        </h2>
        <p className="font-mono text-gray-400 text-sm md:text-base">
          The architects who built the foundation.
        </p>
      </div>

      <div className="relative z-10 flex flex-col gap-32">
        {LEADERSHIP_DATA.map((era, index) => (
          <div key={era.year} className="flex flex-col md:flex-row gap-8 md:gap-16">
            {/* Sticky Year */}
            <div className="md:w-1/3">
              <div className="sticky top-32">
                <h3 className="text-5xl md:text-7xl font-sans font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
                  {era.year}
                </h3>
                <div className="h-[1px] w-full bg-glass-border mt-8" />
              </div>
            </div>

            {/* Scrolling Cards */}
            <div className="md:w-2/3 flex flex-col gap-8">
              {era.members.map((member, mIndex) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: mIndex * 0.1 }}
                  className="bg-glass border border-glass-border rounded-3xl p-6 flex items-center gap-6 group hover:bg-white/[0.05] transition-colors"
                >
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0 border-2 border-glass-border group-hover:border-[#00FF41] transition-colors">
                    <img 
                      src={member.photo} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-2xl font-sans font-bold mb-2">{member.name}</h4>
                    <p className="font-mono text-[#00FF41] text-sm uppercase tracking-wider">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
