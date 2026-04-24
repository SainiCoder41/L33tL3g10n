import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaLinkedinIn, FaTwitter, FaBehance, FaInstagram } from 'react-icons/fa';
import Rakshita from "@/images/Rakshita.jpg";
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  year: string;
  photo: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    behance?: string;
  };
}

const ALL_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Akhil Reddy', role: 'COORDINATOR', year: '2026', photo: 'https://picsum.photos/seed/alice/600/600', social: { linkedin: '#', twitter: '#', instagram: '#' } },
  { id: '2', name: 'Jitendra Saini', role: 'Technical Head', year: '2026', photo: 'https://picsum.photos/seed/bob/600/600', social: { linkedin: '#', twitter: '#' } },
  { id: '3', name: 'Khanoj Reddy Mekala', role: 'TREASURER', year: '2026', photo: 'https://picsum.photos/seed/diana/600/600', social: { linkedin: '#', behance: '#' } },
  { id: '4', name: 'Devi Siri', role: 'Event Head', year: '2026', photo: 'https://picsum.photos/seed/kara/600/600', social: { instagram: '#', linkedin: '#' } },
  { id: '5', name: 'Divyanshu', role: 'DESIGNER', year: '2026', photo: 'https://picsum.photos/seed/liam/600/600', social: { twitter: '#', linkedin: '#' } },
  { id: '6', name: 'Nitin Verma', role: 'DESIGNER', year: '2026', photo: 'https://picsum.photos/seed/liam/600/600', social: { linkedin: '#' } },
  { id: '7', name: 'Rakshita Singh', role: 'SUB-Technical Head', year: '2026', photo: Rakshita, social: { instagram: '#', linkedin: '#' } },
  { id: '8', name: 'Grandhi Yuvaraja Srinivas', role: 'SUB EVENT MANAGER', year: '2026', photo: 'https://picsum.photos/seed/evan/600/600', social: { linkedin: '#' } },
  { id: '9', name: 'Anuj Sharma', role: 'SUB EVENT MANAGER', year: '2026', photo: 'https://picsum.photos/seed/george/600/600', social: { twitter: '#', linkedin: '#' } },
  { id: '10', name: 'K.sree chandana', role: 'SUB EVENT MANAGER', year: '2026', photo: 'https://picsum.photos/seed/hannah/600/600', social: { linkedin: '#', instagram: '#' } },
  { id: '11', name: 'Bharat Vaishnav', role: 'DISCIPLINE COMMITTEE', year: '2026', photo: 'https://picsum.photos/seed/fiona/600/600', social: { linkedin: '#' } },
  { id: '12', name: 'Deepak', role: 'DISCIPLINE COMMITTEE', year: '2026', photo: 'https://picsum.photos/seed/fiona/600/600', social: { linkedin: '#', twitter: '#' } },
  { id: '13', name: 'Thakkar Krupa Gaurav', role: 'PUBLIC RELATION', year: '2023', photo: 'https://picsum.photos/seed/ian/600/600', social: { linkedin: '#', instagram: '#' } },
  { id: '14', name: 'Riya Joshi', role: 'PUBLIC RELATION', year: '2026', photo: 'https://picsum.photos/seed/jack/600/600', social: { linkedin: '#', behance: '#' } },
];

// Utility function for className merging
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export function Legion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  // Create 3 columns for the photo grid
  const col1 = ALL_MEMBERS.filter((_, i) => i % 3 === 0);
  const col2 = ALL_MEMBERS.filter((_, i) => i % 3 === 1);
  const col3 = ALL_MEMBERS.filter((_, i) => i % 3 === 2);

  return (
    <section ref={containerRef} className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden min-h-screen">
      {/* Parallax Ghost Text */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-0 left-0 text-[15vw] font-sans font-extrabold text-foreground opacity-[0.02] whitespace-nowrap pointer-events-none select-none z-0"
      >
        LEGION FORCE
      </motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-0 right-0 text-[15vw] font-sans font-extrabold text-foreground opacity-[0.02] whitespace-nowrap pointer-events-none select-none z-0"
      >
        14 WARRIORS
      </motion.div>

      {/* Header Section */}
      <motion.div 
        className="relative z-10 mb-16 text-center"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-0.5 bg-gradient-to-r from-accent to-transparent mx-auto mb-6"
        />
        
        <h1 className="text-6xl md:text-8xl font-sans font-black tracking-tight mb-4 bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
          Meet The Legion
        </h1>
        
        <p className="font-mono text-muted-foreground text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
          The elite force of 14 exceptional individuals driving innovation, 
          excellence, and pushing the boundaries of what's possible.
        </p>
        
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mx-auto mt-8 max-w-2xl"
        />
      </motion.div>

      {/* Main Content: Photo Grid + Member List - LARGER SIZES */}
      <div className="relative z-10 flex flex-col md:flex-row items-start gap-8 md:gap-12 lg:gap-16 w-full">
        
        {/* Left: Photo Grid - INCREASED SIZES */}
        <div className="flex gap-3 md:gap-4 flex-shrink-0 overflow-x-auto pb-2 md:pb-0">
          {/* Column 1 */}
          <div className="flex flex-col gap-3 md:gap-4">
            {col1.map((member) => (
              <PhotoCard
                key={member.id}
                member={member}
                className="w-[140px] h-[150px] sm:w-[180px] sm:h-[190px] md:w-[220px] md:h-[230px] lg:w-[260px] lg:h-[270px]"
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>

          {/* Column 2 - with top margin for staggered effect */}
          <div className="flex flex-col gap-3 md:gap-4 mt-[60px] sm:mt-[80px] md:mt-[100px]">
            {col2.map((member) => (
              <PhotoCard
                key={member.id}
                member={member}
                className="w-[150px] h-[160px] sm:w-[195px] sm:h-[205px] md:w-[240px] md:h-[250px] lg:w-[280px] lg:h-[290px]"
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>

          {/* Column 3 - with smaller top margin */}
          <div className="flex flex-col gap-3 md:gap-4 mt-[30px] sm:mt-[40px] md:mt-[50px]">
            {col3.map((member) => (
              <PhotoCard
                key={member.id}
                member={member}
                className="w-[145px] h-[155px] sm:w-[188px] sm:h-[198px] md:w-[230px] md:h-[240px] lg:w-[270px] lg:h-[280px]"
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>
        </div>

        {/* Right: Member Name List - INCREASED SIZES */}
        <div className="flex flex-col sm:grid sm:grid-cols-2 md:flex md:flex-col gap-4 md:gap-6 pt-0 md:pt-4 flex-1 w-full">
          {ALL_MEMBERS.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              hoveredId={hoveredId}
              onHover={setHoveredId}
            />
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <motion.div 
        className="relative z-10 mt-20 pt-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">14</div>
            <div className="text-sm font-mono text-muted-foreground">Active Members</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">6+</div>
            <div className="text-sm font-mono text-muted-foreground">Years of Legacy</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">10+</div>
            <div className="text-sm font-mono text-muted-foreground">Expert Roles</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">∞</div>
            <div className="text-sm font-mono text-muted-foreground">Innovation</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom decorative element */}
      <div className="relative z-10 mt-16 pt-8 text-center">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <p className="text-muted-foreground/60 text-sm font-mono mt-8">
          United by passion • Driven by excellence • Building the future
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   Photo Card Component - ENHANCED
───────────────────────────────────────── */
function PhotoCard({
  member,
  className,
  hoveredId,
  onHover,
}: {
  member: TeamMember;
  className: string;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
}) {
  const isActive = hoveredId === member.id;
  const isDimmed = hoveredId !== null && !isActive;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: parseInt(member.id) * 0.02 }}
      className={cn(
        'overflow-hidden rounded-2xl cursor-pointer flex-shrink-0 transition-all duration-400',
        className,
        isDimmed ? 'opacity-60' : 'opacity-100',
      )}
      onMouseEnter={() => onHover(member.id)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="relative w-full h-full">
        <img
          src={member.photo}
          alt={member.name}
          className="w-full h-full object-cover transition-all duration-500"
          style={{
            filter: isActive ? 'grayscale(0) brightness(1)' : 'grayscale(0.6) brightness(0.75)',
            transform: isActive ? 'scale(1.03)' : 'scale(1)',
          }}
          referrerPolicy="no-referrer"
        />
        {/* Year badge overlay - INCREASED SIZE */}
        <div className="absolute top-3 right-3 bg-accent/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-mono text-black font-bold shadow-lg">
          {member.year}
        </div>
        {/* Hover overlay with name */}
        <div className={cn(
          'absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-4 transition-opacity duration-300',
          isActive ? 'opacity-100' : 'opacity-0'
        )}>
          <span className="text-white text-sm font-semibold text-center px-2">
            {member.name.split(' ')[0]}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   Member Row Component - ENHANCED
───────────────────────────────────────── */
function MemberRow({
  member,
  hoveredId,
  onHover,
}: {
  member: TeamMember;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
}) {
  const isActive = hoveredId === member.id;
  const isDimmed = hoveredId !== null && !isActive;
  const hasSocial = member.social?.twitter ?? member.social?.linkedin ?? member.social?.instagram ?? member.social?.behance;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3, delay: parseInt(member.id) * 0.02 }}
      className={cn(
        'cursor-pointer transition-all duration-300 group',
        isDimmed ? 'opacity-50' : 'opacity-100',
      )}
      onMouseEnter={() => onHover(member.id)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Name + social - INCREASED SIZES */}
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'w-4 h-3 rounded-[4px] flex-shrink-0 transition-all duration-300',
            isActive ? 'bg-accent w-6' : 'bg-accent/25',
          )}
        />
        <span
          className={cn(
            'text-base md:text-xl font-semibold leading-tight tracking-tight transition-colors duration-300',
            isActive ? 'text-foreground' : 'text-foreground/70 group-hover:text-foreground/90',
          )}
        >
          {member.name}
        </span>

        {/* Social icons - appear on hover - INCREASED SIZE */}
        {hasSocial && (
          <div
            className={cn(
              'flex items-center gap-2 ml-1 transition-all duration-200',
              isActive
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-2 pointer-events-none',
            )}
          >
            {member.social?.twitter && (
              <a
                href={member.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-md text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-150 hover:scale-110"
                title="X / Twitter"
              >
                <FaTwitter size={12} />
              </a>
            )}
            {member.social?.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-md text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-150 hover:scale-110"
                title="LinkedIn"
              >
                <FaLinkedinIn size={12} />
              </a>
            )}
            {member.social?.instagram && (
              <a
                href={member.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-md text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-150 hover:scale-110"
                title="Instagram"
              >
                <FaInstagram size={12} />
              </a>
            )}
            {member.social?.behance && (
              <a
                href={member.social.behance}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-md text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-150 hover:scale-110"
                title="Behance"
              >
                <FaBehance size={12} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Role - INCREASED SIZE */}
      <p className="mt-1.5 pl-[28px] text-[9px] md:text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground group-hover:text-muted-foreground/80 transition-colors">
        {member.role}
      </p>
    </motion.div>
  );
}