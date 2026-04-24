import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowUpRight, X } from 'lucide-react';
import Stack from '../components/Stack';

interface Event {
  id: number;
  title: string;
  date: string;
  category: string;
  image: string;
  status: string;
  description: string;
  galleryImages: string[];
}

const EVENTS_DATA: Event[] = [
  {
    id: 1,
    title: "Tech Decoded Challenge",
    date: "Oct 24, 2026",
    category: "Hackathons",
    image: "https://picsum.photos/seed/techdecoded/800/800",
    status: "Upcoming",
    description: "A 48-hour intensive hackathon focused on reverse engineering and algorithmic optimization.",
    galleryImages: [
      "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1452626212852-811d58933cae?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=500&auto=format"
    ]
  },
  {
    id: 2,
    title: "AI Slingshot Hackathon",
    date: "Feb 19, 2026",
    category: "Hackathons",
    image: "https://picsum.photos/seed/aislingshot/800/600",
    status: "Past",
    description: "A rapid-fire hackathon focused on building AI-driven solutions, agentic workflows, and next-gen LLM applications.",
    galleryImages: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=500&auto=format"
    ]
  },
  {
    id: 3,
    title: "Zero-Day Exploit Workshop",
    date: "Jan 15, 2026",
    category: "Workshops",
    image: "https://picsum.photos/seed/zeroday/800/1000",
    status: "Past",
    description: "Deep dive into finding and patching vulnerabilities in modern web stacks.",
    galleryImages: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=500&auto=format"
    ]
  },
  {
    id: 4,
    title: "Web3 Smart Contracts",
    date: "Nov 10, 2025",
    category: "Workshops",
    image: "https://picsum.photos/seed/web3/800/700",
    status: "Past",
    description: "Hands-on session building secure smart contracts on Ethereum.",
    galleryImages: [
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1621504450181-5d356f61d307?q=80&w=500&auto=format",
      "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=500&auto=format"
    ]
  }
];

const CATEGORIES: string[] = ["All", "Hackathons", "Workshops"];

export function Events(): JSX.Element {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filteredEvents: Event[] = EVENTS_DATA.filter(
    (event) => activeCategory === "All" || event.category === activeCategory
  );

  // Sort events to show AI Slingshot and Tech Decoded first
  const sortedEvents: Event[] = [...filteredEvents].sort((a, b) => {
    const priorityIds: number[] = [2, 1]; // AI Slingshot first, then Tech Decoded
    const aIndex: number = priorityIds.indexOf(a.id);
    const bIndex: number = priorityIds.indexOf(b.id);
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return 0;
  });

  const handleCardClick = (event: Event): void => {
    setSelectedEvent(event);
  };

  const closeModal = (): void => {
    setSelectedEvent(null);
  };

  return (
    <>
      <section className="relative py-32 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto min-h-screen">
        <div className="relative z-10 mb-16 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tight mb-4">
            Event Gallery
          </h1>
          <p className="font-mono text-gray-500 text-base md:text-lg max-w-2xl mb-2">
            Sir Padampat Singhania University (SPSU)
          </p>
          <p className="font-mono text-gray-400 text-sm md:text-base max-w-2xl">
            A visual archive of our hackathons, workshops, and cyber-warfare training sessions.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center md:justify-start">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-mono text-sm uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === category
                  ? "bg-[var(--color-accent)]/10 border-[var(--color-accent)] text-[var(--color-accent)] shadow-[0_0_15px_rgba(0,255,65,0.2)]"
                  : "bg-transparent border-glass-border text-gray-400 hover:border-gray-500 hover:text-text"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {sortedEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, type: "spring" }}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleCardClick(event)}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-glass border border-glass-border hover:border-[var(--color-accent)]/50 transition-colors duration-500 shadow-[0_0_0_rgba(0,255,65,0)] hover:shadow-[0_0_30px_rgba(0,255,65,0.15)] cursor-pointer"
              >
                <div className="relative h-auto">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full font-mono text-xs uppercase tracking-wider border ${
                      event.status === 'Upcoming' 
                        ? 'bg-[var(--color-accent)]/10 text-[var(--color-accent)] border-[var(--color-accent)]/30' 
                        : 'bg-black/20 text-gray-300 border-gray-500/30'
                    }`}>
                      {event.status}
                    </span>
                    <span className="flex items-center gap-2 text-gray-300 font-mono text-xs">
                      <Calendar className="w-3 h-3" />
                      {event.date}
                    </span>
                  </div>
                  <h3 className="text-2xl font-sans font-bold mb-2 flex items-center justify-between group-hover:text-[var(--color-accent)] transition-colors text-white">
                    {event.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                  </h3>
                  <p className="text-gray-300 font-mono text-sm line-clamp-2">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Modal for Image Stack */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-[var(--color-bg)] rounded-2xl max-w-lg w-full p-6 border border-[var(--color-accent)]/30 shadow-[0_0_50px_rgba(0,255,65,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute -top-3 -right-3 p-2 bg-black/80 rounded-full border border-[var(--color-accent)]/50 text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-black transition-all duration-300 z-10"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-2xl font-bold mb-2 text-white pr-8">
                {selectedEvent.title}
              </h2>
              <p className="text-[var(--color-accent)] font-mono text-sm mb-6">
                {selectedEvent.date} • {selectedEvent.category}
              </p>
              
              <div style={{ width: '100%', height: '400px' }}>
                <Stack
                  randomRotation={false}
                  sensitivity={200}
                  sendToBackOnClick={true}
                  cards={selectedEvent.galleryImages.map((src: string, i: number) => (
                    <img 
                      key={i} 
                      src={src} 
                      alt={`${selectedEvent.title} - ${i + 1}`} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  ))}
                  autoplay={false}
                  autoplayDelay={3000}
                  pauseOnHover={false}
                />
              </div>
              
              <p className="text-gray-300 font-mono text-sm mt-6 text-center">
                Click or drag cards to navigate through the gallery
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}