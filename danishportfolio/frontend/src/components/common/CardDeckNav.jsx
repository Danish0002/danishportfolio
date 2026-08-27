import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCardTransition } from '../../context/CardTransitionContext';

const SECTIONS = [
  {
    id: 'hero',
    label: 'Home',
    tag: 'Intro',
    emoji: '🏠',
    image: '/Cards/card1.png',
    accent: 'from-sky-400 to-blue-500',
    description: 'Welcome & Highlights',
  },
  {
    id: 'experience',
    label: 'Experience',
    tag: 'Career',
    emoji: '💼',
    image: '/Cards/experience.png',
    accent: 'from-blue-500 to-indigo-600',
    description: 'Fresh Gravity Analyst',
  },
  {
    id: 'stats',
    label: 'Profiles',
    tag: 'Metrics',
    emoji: '📊',
    image: '/Cards/profiles.png',
    accent: 'from-cyan-400 to-sky-600',
    description: 'GitHub & LeetCode stats',
  },
  {
    id: 'projects',
    label: 'Projects',
    tag: 'Works',
    emoji: '🚀',
    image: '/Cards/projects.png',
    accent: 'from-sky-500 to-blue-600',
    description: 'Web, Mobile & AI Apps',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    tag: 'Badges',
    emoji: '🏆',
    image: '/Cards/certificates.png',
    accent: 'from-amber-400 to-orange-500',
    description: 'Accreditations & Certs',
  },
  {
    id: 'education',
    label: 'Education',
    tag: 'Academic',
    emoji: '🎓',
    image: '/Cards/education.png',
    accent: 'from-emerald-400 to-teal-600',
    description: 'Engineering Background',
  },
  {
    id: 'contact',
    label: 'Contact',
    tag: 'Connect',
    emoji: '✉️',
    image: '/Cards/contact.png',
    accent: 'from-blue-500 to-cyan-500',
    description: 'Get In Touch',
  },
];

// Angles (in degrees) for the top-right fan arc (from straight down ~95° to straight left ~175°)
const FAN_ANGLES = [95, 108, 122, 135, 148, 162, 175];
const FAN_RADIUS = 140; // px distance each card travels from top-right center

export default function CardDeckNav({ containerRef }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredCard, setHoveredCard] = useState(null);
  const deckRef = useRef(null);
  const { triggerCardFlush } = useCardTransition();

  // Auto-collapse when user clicks outside or starts scrolling away
  useEffect(() => {
    if (!isOpen) return;

    const closeDeck = () => setIsOpen(false);
    const scrollContainer = containerRef?.current || document.querySelector('main');

    const handlePointerDown = (e) => {
      if (deckRef.current && !deckRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    // Listen for outside clicks
    document.addEventListener('pointerdown', handlePointerDown);
    // Listen for any scroll/wheel/touch navigation
    scrollContainer?.addEventListener('scroll', closeDeck, { passive: true });
    window.addEventListener('scroll', closeDeck, { passive: true });
    window.addEventListener('wheel', closeDeck, { passive: true });
    window.addEventListener('touchmove', closeDeck, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      scrollContainer?.removeEventListener('scroll', closeDeck);
      window.removeEventListener('scroll', closeDeck);
      window.removeEventListener('wheel', closeDeck);
      window.removeEventListener('touchmove', closeDeck);
    };
  }, [isOpen, containerRef]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const root = containerRef?.current || null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root, rootMargin: '-30% 0px -30% 0px', threshold: 0.2 }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [containerRef]);

  const handleCardClick = (section) => {
    setIsOpen(false);
    triggerCardFlush(section);
  };

  return (
    <>
      {/* Deck anchor — top-right corner with entrance fly-in from left */}
      <motion.div
        ref={deckRef}
        initial={{ x: -120, opacity: 0, scale: 0.8 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 85, damping: 14, mass: 0.9, delay: 0.2 }}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 select-none"
      >

        {/* Fan cards */}
        {SECTIONS.map((section, i) => {
          const angle = FAN_ANGLES[i];
          const rad = (angle * Math.PI) / 180;
          const targetX = Math.cos(rad) * FAN_RADIUS; // Negative (moves left)
          const targetY = Math.sin(rad) * FAN_RADIUS; // Positive (moves down)
          const isActive = activeSection === section.id;
          const isHovered = hoveredCard === section.id;
          const stackOffX = -i * 1.5;                   // subtle left stagger when collapsed
          const stackOffY = i * 1.5;                    // subtle down stagger when collapsed

          return (
            <motion.div
              key={section.id}
              initial={false}
              animate={{
                x: isOpen ? targetX : stackOffX,
                y: isOpen ? targetY : stackOffY,
                scale: isOpen ? (isHovered ? 1.15 : isActive ? 1.08 : 1) : 1 - i * 0.04,
                rotate: isOpen ? (angle - 135) * 0.35 : i * 2,
                opacity: isOpen ? 1 : i < 4 ? 1 - i * 0.18 : 0,
                zIndex: isOpen ? (isActive || isHovered ? 60 : 50 - i) : 40 - i,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22, delay: isOpen ? i * 0.04 : 0 }}
              style={{ position: 'absolute', top: 0, right: 0, originX: 0.5, originY: 0.5 }}
              onClick={() => isOpen && handleCardClick(section)}
              onHoverStart={() => isOpen && setHoveredCard(section.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="cursor-pointer"
            >
              <div
                className={`
                  relative w-16 h-20 rounded-xl overflow-hidden border shadow-lg transition-shadow duration-200
                  ${isActive
                    ? 'border-sky-400/90 shadow-[0_0_16px_rgba(56,189,248,0.55)]'
                    : 'border-slate-200 shadow-[0_4px_15px_rgba(0,0,0,0.10)]'}
                  ${isHovered ? 'shadow-[0_0_20px_rgba(14,165,233,0.45)]' : ''}
                  bg-white
                `}
              >
                {/* Card Image */}
                <img
                  src={section.image}
                  alt={section.label}
                  className="w-full h-full object-cover object-top"
                />

                {/* Overlay gradient — light, readable on white card */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800/70 via-black/10 to-transparent" />

                {/* Active pulse ring */}
                {isActive && isOpen && (
                  <span className="absolute inset-0 rounded-xl ring-2 ring-sky-400 animate-pulse pointer-events-none" />
                )}

                {/* Label at bottom */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                      className="absolute bottom-1 left-0 right-0 flex flex-col items-center"
                    >
                      <span className="text-[8px] font-bold text-white/90 tracking-wide uppercase leading-tight text-center px-0.5 line-clamp-1">
                        {section.label}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Emoji top-left badge */}
                <div className="absolute top-1 left-1 text-[11px] leading-none">
                  {section.emoji}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Trigger button — collapsed deck */}
        <motion.button
          onClick={() => setIsOpen((v) => !v)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative z-50 w-16 h-20 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 border border-sky-300/60 shadow-[0_8px_30px_rgba(14,165,233,0.35)] flex flex-col items-center justify-center gap-1 text-white transition-all duration-200 hover:shadow-[0_10px_35px_rgba(56,189,248,0.45)] cursor-pointer"
          aria-label="Toggle navigation"
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-xl leading-none"
          >
            {isOpen ? '✕' : '🗂️'}
          </motion.span>
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-80">
            {isOpen ? 'Close' : 'Nav'}
          </span>

        </motion.button>
      </motion.div>
    </>
  );
}
