import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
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
    description: 'Data, AI & Full-Stack Apps',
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

// Distinct fly-in origins from all 4 corners and screen directions for smooth entrance
const FLY_IN_ORIGINS = [
  { x: -480, y: -320, rotateZ: -30, rotateY: 35, scale: 0.45 }, // Top-Left
  { x: 480, y: -280, rotateZ: 30, rotateY: -35, scale: 0.45 },  // Top-Right
  { x: -550, y: 60, rotateZ: -25, rotateY: 40, scale: 0.45 },   // Far Left
  { x: 0, y: 400, rotateZ: 12, rotateY: 0, scale: 0.45 },        // Bottom-Center
  { x: 550, y: 70, rotateZ: 25, rotateY: -40, scale: 0.45 },    // Far Right
  { x: -440, y: 350, rotateZ: -30, rotateY: 30, scale: 0.45 },  // Bottom-Left
  { x: 440, y: 320, rotateZ: 30, rotateY: -30, scale: 0.45 },   // Bottom-Right
];

// Sub-component for individual card with 3D tilt and holographic shine
function HeroDeckCard({
  section,
  index,
  totalCards,
  midIndex,
  hoveredIdx,
  setHoveredIdx,
  selectedIdx,
  handleCardClick,
  isInView,
  isMobile,
  radius,
  angleStepDeg,
  heroSpotlight,
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, shineX: 50, shineY: 50 });
  const isHovered = hoveredIdx === index;
  const isSelected = selectedIdx === index;
  const isInteracting = isHovered || isSelected;
  const diffFromMid = index - midIndex;
  const origin = FLY_IN_ORIGINS[index % FLY_IN_ORIGINS.length];

  // Trigonometric Radial Circle Coordinates
  const angleDeg = diffFromMid * angleStepDeg;
  const angleRad = (angleDeg * Math.PI) / 180;

  // True circular arc path centered below the deck
  const baseX = Math.sin(angleRad) * radius;
  const baseY = (1 - Math.cos(angleRad)) * radius;
  const baseRotate = angleDeg;
  const baseScale = 1 - Math.abs(diffFromMid) * (isMobile ? 0.025 : 0.035);
  // Right-to-Left cascade stacking: Home (index 0) sits in front, cascade flows to right
  const baseZIndex = isHovered ? 60 : isSelected ? 45 : 20 + (totalCards - 1 - index);

  // Radial outward lift vector when hovered or selected
  const liftDistance = isHovered ? (isMobile ? 22 : 34) : isSelected ? (isMobile ? 8 : 12) : 0;
  const liftX = Math.sin(angleRad) * liftDistance;
  const liftY = -Math.cos(angleRad) * liftDistance;

  // Compute active light reflection coordinates (local card hover vs global hero spotlight)
  const currentShineX = isHovered
    ? tilt.shineX
    : heroSpotlight.active
      ? heroSpotlight.x * 100
      : 50;
  const currentShineY = isHovered
    ? tilt.shineY
    : heroSpotlight.active
      ? heroSpotlight.y * 100
      : 50;
  const foilOpacity = isHovered ? 0.45 : heroSpotlight.active ? 0.18 : 0;

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setTilt({
      rotateX: -y * 22,
      rotateY: x * 22,
      shineX: (x + 0.5) * 100,
      shineY: (y + 0.5) * 100,
    });
  };

  const handlePointerLeave = () => {
    setHoveredIdx(null);
    setTilt({ rotateX: 0, rotateY: 0, shineX: 50, shineY: 50 });
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: origin.x,
        y: origin.y,
        rotateZ: origin.rotateZ,
        rotateY: origin.rotateY,
        scale: origin.scale,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              x: baseX + liftX,
              y: baseY + liftY,
              rotateZ: isHovered ? baseRotate * 0.9 : baseRotate,
              scale: isHovered ? (isMobile ? 1.1 : 1.15) : isSelected ? (isMobile ? 1.03 : 1.05) : baseScale,
              rotateY: isHovered ? diffFromMid * -2 : diffFromMid * (isMobile ? -2.5 : -3.5),
            }
          : {
              opacity: 0,
              x: origin.x,
              y: origin.y,
              rotateZ: origin.rotateZ,
              rotateY: origin.rotateY,
              scale: origin.scale,
            }
      }
      transition={
        !isInView
          ? { duration: 0.18, ease: 'easeIn' }
          : isInteracting
            ? { type: 'spring', stiffness: 350, damping: 26, delay: 0 }
            : {
                type: 'spring',
                stiffness: 105,
                damping: 17,
                mass: 0.8,
                delay: index * 0.055,
              }
      }
      onPointerEnter={() => setHoveredIdx(index)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => handleCardClick(section, index)}
      style={{
        zIndex: baseZIndex,
        position: 'absolute',
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className="cursor-pointer group touch-manipulation"
    >
      {/* 3D Dynamic Tilt Wrapper */}
      <motion.div
        animate={{
          rotateX: isHovered ? tilt.rotateX : 0,
          rotateY: isHovered ? tilt.rotateY : 0,
          z: isHovered ? 30 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`
          relative w-[110px] xs:w-[122px] sm:w-[145px] md:w-[160px] lg:w-[170px] h-[168px] xs:h-[185px] sm:h-[215px] md:h-[235px] lg:h-[250px] rounded-xl sm:rounded-2xl p-1.5 sm:p-2 bg-white/95 border transition-shadow duration-300 backdrop-blur-xl
          ${isHovered
            ? 'border-sky-400/80 shadow-[0_12px_28px_rgba(14,165,233,0.2),0_0_12px_rgba(56,189,248,0.1)]'
            : isSelected
              ? 'border-blue-400/90 shadow-[0_10px_25px_rgba(59,130,246,0.25)]'
              : 'border-slate-200/90 shadow-[0_6px_20px_rgba(0,0,0,0.06)] group-hover:border-sky-300'
          }
        `}
      >
        {/* Holographic Prismatic Foil Overlay (Reactive to Global Spotlight & Local Hover) */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden transition-opacity duration-300 z-30"
          style={{ opacity: foilOpacity }}
        >
          {/* Prismatic Radial Sheen */}
          <div
            className="absolute inset-0 mix-blend-color-dodge opacity-40 transition-all duration-75 ease-out"
            style={{
              background: `radial-gradient(circle 140px at ${currentShineX}% ${currentShineY}%, rgba(255,255,255,0.7), rgba(125,211,252,0.4) 25%, rgba(232,121,249,0.25) 50%, rgba(251,191,36,0.15) 75%, transparent 100%)`,
            }}
          />
          {/* Specular Diagonal Reflection Light Bar */}
          <div
            className="absolute inset-0 mix-blend-overlay opacity-25 transition-all duration-75 ease-out"
            style={{
              background: `linear-gradient(${115 + (currentShineX - 50) * 0.9}deg, transparent 25%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.4) 52%, transparent 75%)`,
            }}
          />
        </div>

        {/* Active selection glow ring */}
        {isSelected && (
          <span className="absolute -inset-0.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-sky-400 to-blue-500 opacity-60 blur-xs -z-10 animate-pulse" />
        )}

        {/* Card Image Area (Full-bleed card showcase) */}
        <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-slate-100">
          <img
            src={section.image}
            alt={section.label}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/20" />

          {/* Vertical Section Spine Tab on the Top-Right exposed edge (Semi-transparent Glassmorphism) */}
          <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 flex flex-col items-center gap-1 py-1 px-1 sm:py-1.5 sm:px-1.5 rounded-full bg-slate-900/40 hover:bg-slate-900/60 backdrop-blur-lg border border-white/25 shadow-lg shadow-black/20 z-10 transition-colors duration-200">
            {/* Top Emoji */}
            <div className="flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 text-[11px] sm:text-xs drop-shadow">
              <span>{section.emoji}</span>
            </div>

            {/* Vertical Section Name */}
            <span
              className="text-[9px] xs:text-[10px] sm:text-[11px] font-bold text-white/95 tracking-wider uppercase group-hover:text-sky-300 transition-colors py-0.5 select-none drop-shadow-sm"
              style={{
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                letterSpacing: '0.08em',
              }}
            >
              {section.label}
            </span>

            {/* Bottom Accent Dot or Selection Checkmark */}
            <div className="flex items-center justify-center pt-0.5">
              {isSelected ? (
                <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-sky-400 shrink-0" />
              ) : (
                <span className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r ${section.accent} ring-1 ring-white/30`} />
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function HeroDeckNav() {
  const [isInView, setIsInView] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [heroSpotlight, setHeroSpotlight] = useState({ x: 0.5, y: 0.5, active: false });
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const { triggerCardFlush } = useCardTransition();

  // Track window resize for responsive layout computations
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Global cursor tracking across the entire Hero section for virtual spotlight & reactive sheen
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const handlePointerMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      if (
        e.clientY < rect.top ||
        e.clientY > rect.bottom ||
        e.clientX < rect.left ||
        e.clientX > rect.right
      ) {
        setHeroSpotlight((prev) => (prev.active ? { x: 0.5, y: 0.5, active: false } : prev));
        return;
      }
      const x = (e.clientX - rect.left) / rect.width; // 0.0 to 1.0
      const y = (e.clientY - rect.top) / rect.height; // 0.0 to 1.0
      setHeroSpotlight({ x, y, active: true });
    };

    const handlePointerLeave = () => {
      setHeroSpotlight({ x: 0.5, y: 0.5, active: false });
    };

    heroEl.addEventListener('pointermove', handlePointerMove);
    heroEl.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  // Replay card fly-in animation smoothly every time the user returns to the Hero section
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const mainEl = document.querySelector('main');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          setIsInView(true);
          setSelectedIdx(null);
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.1) {
          setIsInView(false);
          setHoveredIdx(null);
          setSelectedIdx(null);
        }
      },
      { root: mainEl || null, threshold: [0.08, 0.3] }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const handleCardClick = (section, index) => {
    setSelectedIdx(index);
    triggerCardFlush(section);
  };

  const totalCards = SECTIONS.length;
  const midIndex = (totalCards - 1) / 2;

  // Responsive layout variables & Radial geometry parameters
  const isSmallMobile = screenWidth < 420;
  const isMobile = screenWidth < 640;
  const isTablet = screenWidth >= 640 && screenWidth < 1024;

  const radius = isSmallMobile ? 200 : isMobile ? 250 : isTablet ? 320 : 380;
  const angleStepDeg = isSmallMobile ? 7.5 : isMobile ? 8.5 : isTablet ? 9.5 : 10.5;

  // Dynamic ambient glow accent based on hovered card
  const activeAccent = hoveredIdx !== null ? SECTIONS[hoveredIdx].accent : 'from-sky-400 to-blue-500';

  return (
    <div className="relative w-full max-w-xs sm:max-w-md lg:max-w-xl h-[280px] sm:h-[360px] md:h-[420px] lg:h-[460px] flex items-center justify-center select-none perspective-1000 -translate-x-3 sm:-translate-x-6 lg:-translate-x-10">
      {/* Virtual Spotlight Follower Glow that responds to global Hero cursor */}
      <motion.div
        animate={{
          x: heroSpotlight.active ? (heroSpotlight.x - 0.5) * 160 : 0,
          y: heroSpotlight.active ? (heroSpotlight.y - 0.5) * 120 : 0,
          opacity: heroSpotlight.active ? 0.6 : 0.4,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 22 }}
        className={`absolute -inset-6 sm:-inset-10 bg-gradient-to-tr ${activeAccent} rounded-full blur-2xl sm:blur-3xl pointer-events-none transition-colors duration-500`}
      />
      <div className="absolute w-48 sm:w-72 h-48 sm:h-72 bg-sky-200/40 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none" />

      {/* Interactive Deck Stack Container — wraps in a parallax drift layer */}
      <motion.div
        animate={{
          x: heroSpotlight.active ? (heroSpotlight.x - 0.5) * (isMobile ? 28 : 55) : 0,
          y: heroSpotlight.active ? (heroSpotlight.y - 0.5) * (isMobile ? 20 : 36) : 0,
        }}
        transition={{ type: 'spring', stiffness: 60, damping: 18, mass: 1.2 }}
        className="relative w-full h-[250px] sm:h-[320px] md:h-[380px] lg:h-[400px] flex items-center justify-center"
      >
        {SECTIONS.map((section, index) => (
          <HeroDeckCard
            key={section.id}
            section={section}
            index={index}
            totalCards={totalCards}
            midIndex={midIndex}
            hoveredIdx={hoveredIdx}
            setHoveredIdx={setHoveredIdx}
            selectedIdx={selectedIdx}
            handleCardClick={handleCardClick}
            isInView={isInView}
            isMobile={isMobile}
            radius={radius}
            angleStepDeg={angleStepDeg}
            heroSpotlight={heroSpotlight}
          />
        ))}
      </motion.div>
    </div>
  );
}
