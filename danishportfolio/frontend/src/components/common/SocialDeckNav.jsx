import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Globe } from 'lucide-react';

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    emoji: '💼',
    url: 'https://linkedin.com/in/alamdanish',
    image: '/LinkedIn.png',
    accent: 'from-sky-500 to-blue-600',
    borderColor: 'border-sky-400/80',
    glowColor: 'shadow-[0_0_20px_rgba(14,165,233,0.5)]',
  },
  {
    id: 'github',
    label: 'GitHub',
    emoji: '💻',
    url: 'https://github.com/alamdanish',
    image: '/github.png',
    accent: 'from-slate-600 to-slate-800',
    borderColor: 'border-slate-400/80',
    glowColor: 'shadow-[0_0_20px_rgba(100,116,139,0.5)]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    emoji: '📸',
    url: 'https://instagram.com/_alam_danish',
    image: '/instagram.png',
    accent: 'from-sky-400 to-blue-500',
    borderColor: 'border-sky-300/80',
    glowColor: 'shadow-[0_0_20px_rgba(56,189,248,0.5)]',
  },
  {
    id: 'email',
    label: 'Contact',
    emoji: '✉️',
    url: '#contact',
    image: '/Cards/contact.png',
    accent: 'from-blue-500 to-blue-700',
    borderColor: 'border-blue-400/80',
    glowColor: 'shadow-[0_0_20px_rgba(59,130,246,0.5)]',
  },
];

// Angles (in degrees) for the bottom-right fan arc (spreading left and up)
const FAN_ANGLES = [95, 122, 148, 175];
const FAN_RADIUS = 140; // px distance each card travels from bottom-right center

export default function SocialDeckNav({ containerRef }) {
  const [isOpen, setIsOpen]           = useState(false);
  const [hoveredCard, setHoveredCard]  = useState(null);
  const deckRef = useRef(null);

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

  const handleCardClick = (url) => {
    if (url.startsWith('#')) {
      const el = document.querySelector(url);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Social Deck anchor — bottom-right corner with entrance fly-in from left */}
      <motion.div
        ref={deckRef}
        initial={{ x: -120, opacity: 0, scale: 0.8 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 85, damping: 14, mass: 0.9, delay: 0.35 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 select-none"
      >

        {/* Fan cards */}
        {SOCIAL_LINKS.map((link, i) => {
          const angle     = FAN_ANGLES[i];
          const rad       = (angle * Math.PI) / 180;
          const targetX   = Math.cos(rad) * FAN_RADIUS; // negative = moves left
          const targetY   = -Math.sin(rad) * FAN_RADIUS; // negative = moves up
          const isHovered = hoveredCard === link.id;
          const stackOffX = -i * 1.5;                    // subtle left stagger when collapsed
          const stackOffY = -i * 1.5;                    // subtle up stagger when collapsed

          return (
            <motion.div
              key={link.id}
              initial={false}
              animate={{
                x:       isOpen ? targetX     : stackOffX,
                y:       isOpen ? targetY     : stackOffY,
                scale:   isOpen ? (isHovered ? 1.15 : 1) : 1 - i * 0.04,
                rotate:  isOpen ? (45 - angle) * 0.35 : -i * 2,
                opacity: isOpen ? 1 : i < 3 ? 1 - i * 0.2 : 0,
                zIndex:  isOpen ? (isHovered ? 60 : 50 - i) : 40 - i,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22, delay: isOpen ? i * 0.04 : 0 }}
              style={{ position: 'absolute', top: 0, left: 0, originX: 0.5, originY: 0.5 }}
              onClick={() => isOpen && handleCardClick(link.url)}
              onHoverStart={() => isOpen && setHoveredCard(link.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="cursor-pointer group"
            >
              <div
                className={`
                  relative w-16 h-20 rounded-xl overflow-hidden border shadow-lg transition-all duration-200
                  ${isHovered ? `${link.borderColor} ${link.glowColor}` : 'border-slate-200 shadow-[0_4px_15px_rgba(0,0,0,0.10)]'}
                  bg-white p-1 flex flex-col items-center justify-between
                `}
              >
                {/* Image / Logo Portion */}
                <div className="relative w-full h-[65%] rounded-lg overflow-hidden flex items-center justify-center bg-slate-100">
                  <img
                    src={link.image}
                    alt={link.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-800/60 via-transparent to-transparent" />
                </div>

                {/* Label at bottom */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                      className="w-full flex items-center justify-center gap-0.5 pb-0.5"
                    >
                      <span className="text-[8px] font-bold text-slate-700 tracking-wide uppercase leading-tight text-center px-0.5 line-clamp-1">
                        {link.label}
                      </span>
                      <ExternalLink className="w-2 h-2 text-sky-500 shrink-0" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Emoji Badge */}
                <div className="absolute top-1 left-1 text-[10px] leading-none">
                  {link.emoji}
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
          aria-label="Toggle social links menu"
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-xl leading-none"
          >
            {isOpen ? '✕' : '🌐'}
          </motion.span>
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-80">
            {isOpen ? 'Close' : 'Social'}
          </span>

        </motion.button>
      </motion.div>
    </>
  );
}
