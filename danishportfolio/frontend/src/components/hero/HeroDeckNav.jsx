import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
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

// Preserved distinct fly-in origins from all 4 corners and screen directions for smooth aerodynamic entrance
const FLY_IN_ORIGINS = [
  { x: -480, y: -320, rotateZ: -30, rotateY: 35, scale: 0.45 }, // Top-Left
  { x: 480, y: -280, rotateZ: 30, rotateY: -35, scale: 0.45 },  // Top-Right
  { x: -550, y: 60, rotateZ: -25, rotateY: 40, scale: 0.45 },   // Far Left
  { x: 0, y: 400, rotateZ: 12, rotateY: 0, scale: 0.45 },        // Bottom-Center
  { x: 550, y: 70, rotateZ: 25, rotateY: -40, scale: 0.45 },    // Far Right
  { x: -440, y: 350, rotateZ: -30, rotateY: 30, scale: 0.45 },  // Bottom-Left
  { x: 440, y: 320, rotateZ: 30, rotateY: -30, scale: 0.45 },   // Bottom-Right
];

// Sub-component for individual card with hardware-accelerated 3D tilt & smooth aerodynamic flight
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
}) {
  const isHovered = hoveredIdx === index;
  const isSelected = selectedIdx === index;
  const isInteracting = isHovered || isSelected;
  const diffFromMid = index - midIndex;
  const origin = FLY_IN_ORIGINS[index % FLY_IN_ORIGINS.length];

  // Motion values for smooth hardware-accelerated 3D tilt (0 React re-renders on mousemove)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springRotateX = useSpring(tiltX, { stiffness: 350, damping: 26 });
  const springRotateY = useSpring(tiltY, { stiffness: 350, damping: 26 });

  // Holographic reflection coordinates linked to tilt motion values
  const shineX = useSpring(useTransform(tiltY, [-20, 20], [15, 85]), { stiffness: 300, damping: 28 });
  const shineY = useSpring(useTransform(tiltX, [20, -20], [15, 85]), { stiffness: 300, damping: 28 });
  const foilGrad = useMotionTemplate`radial-gradient(circle 140px at ${shineX}% ${shineY}%, rgba(255,255,255,0.7), rgba(125,211,252,0.4) 25%, rgba(232,121,249,0.25) 50%, rgba(251,191,36,0.15) 75%, transparent 100%)`;
  const specularGrad = useMotionTemplate`linear-gradient(${useTransform(shineX, [0, 100], [70, 160])}deg, transparent 25%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.4) 52%, transparent 75%)`;

  // Trigonometric Radial Arc Geometry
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
  const liftDistance = isHovered ? (isMobile ? 24 : 36) : isSelected ? (isMobile ? 8 : 12) : 0;
  const liftX = Math.sin(angleRad) * liftDistance;
  const liftY = -Math.cos(angleRad) * liftDistance;

  // Sibling card deflection: subtle parting of neighboring cards when one is hovered
  const isHoveringAny = hoveredIdx !== null;
  const diffFromHovered = isHoveringAny ? index - hoveredIdx : 0;
  const isNeighbor = Math.abs(diffFromHovered) === 1;
  const siblingShiftX = isNeighbor ? (diffFromHovered > 0 ? 8 : -8) : 0;
  const siblingRotate = isNeighbor ? (diffFromHovered > 0 ? 2 : -2) : 0;

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    tiltX.set(-y * 20);
    tiltY.set(x * 20);
  };

  const handlePointerLeave = () => {
    setHoveredIdx(null);
    tiltX.set(0);
    tiltY.set(0);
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
        filter: 'blur(8px)',
      }}
      animate={
        isInView
          ? {
            opacity: 1,
            x: baseX + liftX + siblingShiftX,
            y: baseY + liftY,
            rotateZ: isHovered ? baseRotate * 0.88 : (baseRotate + siblingRotate),
            scale: isHovered ? (isMobile ? 1.1 : 1.15) : isSelected ? (isMobile ? 1.03 : 1.05) : baseScale,
            rotateY: isHovered ? diffFromMid * -1.8 : diffFromMid * (isMobile ? -2.2 : -3.2),
            filter: 'blur(0px)',
          }
          : {
            opacity: 0,
            x: origin.x,
            y: origin.y,
            rotateZ: origin.rotateZ,
            rotateY: origin.rotateY,
            scale: origin.scale,
            filter: 'blur(8px)',
          }
      }
      transition={
        !isInView
          ? {
            duration: 0.42,
            ease: [0.32, 0, 0.67, 0],
          }
          : isInteracting
            ? {
              type: 'spring',
              stiffness: 320,
              damping: 24,
              mass: 0.6,
            }
            : {
              type: 'spring',
              stiffness: 85,
              damping: 14,
              mass: 0.85,
              delay: index * 0.065,
              opacity: { duration: 0.5, ease: 'easeOut', delay: index * 0.065 },
              filter: { duration: 0.6, ease: 'easeOut', delay: index * 0.065 },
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
        willChange: 'transform, filter, opacity',
      }}
      className="cursor-pointer group touch-manipulation"
    >
      {/* 3D Dynamic Tilt Wrapper (runs on GPU compositor with 0 React re-renders) */}
      <motion.div
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          z: isHovered ? 32 : 0,
          transformStyle: 'preserve-3d',
        }}
        className={`
          relative w-[110px] xs:w-[122px] sm:w-[145px] md:w-[160px] lg:w-[170px] h-[168px] xs:h-[185px] sm:h-[215px] md:h-[235px] lg:h-[250px] rounded-xl sm:rounded-2xl p-1.5 sm:p-2 bg-white/95 border transition-shadow duration-300 backdrop-blur-xl
          ${isHovered
            ? 'border-sky-400/90 shadow-[0_16px_36px_rgba(14,165,233,0.24),0_0_16px_rgba(56,189,248,0.15)]'
            : isSelected
              ? 'border-blue-400/90 shadow-[0_12px_28px_rgba(59,130,246,0.25)]'
              : 'border-slate-200/90 shadow-[0_6px_20px_rgba(0,0,0,0.06)] group-hover:border-sky-300'
          }
        `}
      >
        {/* Holographic Prismatic Foil Overlay (Smoothly interpolated via motion template) */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden transition-opacity duration-300 z-30"
          style={{ opacity: isHovered ? 0.48 : 0 }}
        >
          {/* Prismatic Radial Sheen */}
          <motion.div
            className="absolute inset-0 mix-blend-color-dodge opacity-40"
            style={{ background: foilGrad }}
          />
          {/* Specular Diagonal Reflection Light Bar */}
          <motion.div
            className="absolute inset-0 mix-blend-overlay opacity-25"
            style={{ background: specularGrad }}
          />
        </motion.div>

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
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const { triggerCardFlush } = useCardTransition();

  // Motion values for global hero spotlight (zero re-render overhead while cards fly in)
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);
  const smoothGlowX = useSpring(spotlightX, { stiffness: 80, damping: 20 });
  const smoothGlowY = useSpring(spotlightY, { stiffness: 80, damping: 20 });

  // Responsive layout variables & geometry parameters
  const isSmallMobile = screenWidth < 420;
  const isMobile = screenWidth < 640;
  const isTablet = screenWidth >= 640 && screenWidth < 1024;

  const parallaxMultiplier = isMobile ? 0.2 : 0.35;
  const deckParallaxX = useSpring(useTransform(spotlightX, (val) => val * parallaxMultiplier), { stiffness: 60, damping: 18 });
  const deckParallaxY = useSpring(useTransform(spotlightY, (val) => val * parallaxMultiplier), { stiffness: 60, damping: 18 });

  // Track window resize for responsive layout computations
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Global cursor tracking with MotionValues (runs at 60/120fps with zero React component re-renders)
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
        spotlightX.set(0);
        spotlightY.set(0);
        return;
      }
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 160;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 120;
      spotlightX.set(x);
      spotlightY.set(y);
    };

    const handlePointerLeave = () => {
      spotlightX.set(0);
      spotlightY.set(0);
    };

    heroEl.addEventListener('pointermove', handlePointerMove);
    heroEl.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [spotlightX, spotlightY]);

  // Replay card fly-in animation smoothly with hysteresis buffer to avoid scroll snap flutter
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const mainEl = document.querySelector('main');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          setIsInView(true);
          setSelectedIdx(null);
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.1) {
          setIsInView(false);
          setHoveredIdx(null);
          setSelectedIdx(null);
        }
      },
      { root: mainEl || null, threshold: [0.1, 0.25] }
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

  const radius = isSmallMobile ? 200 : isMobile ? 250 : isTablet ? 320 : 380;
  const angleStepDeg = isSmallMobile ? 7.5 : isMobile ? 8.5 : isTablet ? 9.5 : 10.5;

  // Dynamic ambient glow accent based on hovered card
  const activeAccent = hoveredIdx !== null ? SECTIONS[hoveredIdx].accent : 'from-sky-400 to-blue-500';

  return (
    <div className="relative w-full max-w-xs sm:max-w-md lg:max-w-xl h-[280px] sm:h-[360px] md:h-[420px] lg:h-[460px] flex items-center justify-center select-none perspective-1000 -translate-x-3 sm:-translate-x-6 lg:-translate-x-10">
      {/* Virtual Spotlight Follower Glow that responds smoothly to hero cursor */}
      <motion.div
        style={{
          x: smoothGlowX,
          y: smoothGlowY,
        }}
        className={`absolute -inset-6 sm:-inset-10 bg-gradient-to-tr ${activeAccent} rounded-full blur-2xl sm:blur-3xl opacity-45 pointer-events-none transition-colors duration-500`}
      />
      <div className="absolute w-48 sm:w-72 h-48 sm:h-72 bg-sky-200/40 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none" />

      {/* Interactive Deck Stack Container — parallax drift layer driven by motion values */}
      <motion.div
        style={{
          x: deckParallaxX,
          y: deckParallaxY,
        }}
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
          />
        ))}
      </motion.div>
    </div>
  );
}
