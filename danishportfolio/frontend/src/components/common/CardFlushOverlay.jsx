import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCardTransition } from '../../context/CardTransitionContext';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';

export default function CardFlushOverlay() {
  const { transitionState } = useCardTransition();
  const { active, card } = transitionState;

  return (
    <AnimatePresence>
      {active && card && (
        <motion.div
          key="card-flush-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ perspective: 1200 }}
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden select-none"
        >
          {/* Glassmorphic backdrop with ambient color wash */}
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(10px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-slate-900/25"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/15 via-transparent to-blue-600/15" />
            {/* Center radial burst */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-400/20 rounded-full blur-[120px] animate-pulse" />
          </motion.div>

          {/* Flying 3D Card Flush matching the new Card Deck structure */}
          <motion.div
            initial={{
              scale: 0.5,
              y: 70,
              x: -30,
              rotateX: 22,
              rotateY: -30,
              rotateZ: -12,
              opacity: 0,
            }}
            animate={{
              scale: [0.5, 1.15, 1.3],
              y: [70, 0, -25],
              x: [-30, 0, 10],
              rotateX: [22, 0, -8],
              rotateY: [-30, 0, 12],
              rotateZ: [-12, 0, 5],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 0.55,
              times: [0, 0.45, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative z-10 w-[210px] xs:w-[230px] sm:w-[270px] md:w-[300px] h-[310px] xs:h-[340px] sm:h-[395px] md:h-[435px] rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 bg-white/95 border-2 border-sky-400/90 shadow-[0_25px_60px_rgba(14,165,233,0.45),0_0_30px_rgba(56,189,248,0.3)] backdrop-blur-2xl"
          >
            {/* Holographic Prismatic Foil Overlay */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden z-30 opacity-40">
              <div
                className="absolute inset-0 mix-blend-color-dodge opacity-40"
                style={{
                  background: 'radial-gradient(circle 200px at 50% 40%, rgba(255,255,255,0.7), rgba(125,211,252,0.4) 25%, rgba(232,121,249,0.25) 50%, rgba(251,191,36,0.15) 75%, transparent 100%)',
                }}
              />
              <div
                className="absolute inset-0 mix-blend-overlay opacity-25"
                style={{
                  background: 'linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.4) 52%, transparent 75%)',
                }}
              />
            </div>

            {/* Glowing active outline pulse */}
            <div
              className={`absolute -inset-1 rounded-2xl sm:rounded-3xl bg-gradient-to-r ${card.accent || 'from-sky-400 via-blue-500 to-indigo-500'} opacity-75 blur-md -z-10 animate-pulse`}
            />

            {/* Full-bleed Card Image Area (matching new Card Structure) */}
            <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100">
              <img
                src={card.image || '/Cards/card1.png'}
                alt={card.label}
                className="w-full h-full object-cover object-top scale-105"
              />
              {/* Dynamic Contrast Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-slate-900/30" />

              {/* Vertical Section Spine Tab on the Top-Right exposed edge */}
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col items-center gap-1.5 py-1.5 px-1.5 sm:py-2 sm:px-2 rounded-full bg-slate-900/50 backdrop-blur-lg border border-white/30 shadow-lg shadow-black/25 z-20">
                {/* Top Emoji */}
                <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 text-xs sm:text-sm drop-shadow">
                  <span>{card.emoji}</span>
                </div>

                {/* Vertical Section Name */}
                <span
                  className="text-[10px] sm:text-xs font-black text-white/95 tracking-widest uppercase py-1 select-none drop-shadow-sm"
                  style={{
                    writingMode: 'vertical-rl',
                    textOrientation: 'mixed',
                    letterSpacing: '0.1em',
                  }}
                >
                  {card.label}
                </span>

                {/* Bottom Accent Dot */}
                <div className="flex items-center justify-center pt-0.5">
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-gradient-to-r ${card.accent || 'from-sky-400 to-blue-500'} ring-2 ring-white/40 animate-ping`} />
                </div>
              </div>

              {/* Sparkle top-left accent */}
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 p-1.5 sm:p-2 rounded-full bg-slate-900/50 backdrop-blur-md border border-white/20 text-sky-300 shadow-md">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" style={{ animationDuration: '3s' }} />
              </div>

              {/* Bottom Card Title & Description Glassmorphism Bar */}
              <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-slate-900/65 backdrop-blur-md border border-white/15 shadow-xl z-20">
                <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-sky-400">
                  <span className="flex items-center gap-1">
                    <span>{card.tag || 'SECTION'}</span>
                  </span>
                  <div className="flex items-center gap-1 text-slate-300 font-mono">
                    <span>ENTERING</span>
                    <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-sky-400" />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white tracking-tight mt-0.5 flex items-center justify-between">
                  <span>{card.label}</span>
                  <span className="text-sm">{card.emoji}</span>
                </h3>
                {card.description && (
                  <p className="text-[10px] sm:text-[11px] text-slate-300 font-medium line-clamp-1 mt-0.5">
                    {card.description}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
