import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, Layers } from 'lucide-react';

const CARD_DATA = [
  {
    id: 1,
    title: "Full-Stack Web Platforms",
    subtitle: "React • Node.js • Next.js",
    category: "Featured Work",
    image: "/Cards/card1.png",
    accent: "from-purple-500 to-indigo-600",
  },
  {
    id: 2,
    title: "Mobile App Architecture",
    subtitle: "Android • Cross-Platform",
    category: "Mobile Project",
    image: "/Cards/experience.png",
    accent: "from-pink-500 to-rose-600",
  },
  {
    id: 3,
    title: "Real-Time Data Dashboards",
    subtitle: "Vite • Tailwind • OpenWeather",
    category: "Web Application",
    image: "/Cards/profiles.png",
    accent: "from-blue-500 to-cyan-600",
  },
  {
    id: 4,
    title: "AI & LLM Integration",
    subtitle: "LangChain • Groq • Gemini",
    category: "AI Solution",
    image: "/Cards/projects.png",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: 5,
    title: "UI/UX & Interactive Systems",
    subtitle: "3D Animations • Responsive Design",
    category: "Design System",
    image: "/Cards/certificates.png",
    accent: "from-amber-500 to-orange-600",
  },
];

// Distinct fly-in origins from all directions (corners, sides, deep top)
const FLY_IN_ORIGINS = [
  { x: -750, y: -500, rotateZ: -45, rotateY: 50, scale: 0.2 }, // Top-Left
  { x: 750, y: -450, rotateZ: 50, rotateY: -50, scale: 0.2 },  // Top-Right
  { x: -800, y: 150, rotateZ: -35, rotateY: 60, scale: 0.2 },  // Far Left
  { x: 800, y: 180, rotateZ: 40, rotateY: -60, scale: 0.2 },   // Far Right
  { x: 0, y: 700, rotateZ: 20, rotateY: 0, scale: 0.2 },        // Deep Bottom
];

export default function CardStack() {
  // Store order of indices: e.g. [0, 1, 2, 3, 4]
  const [deck, setDeck] = useState([0, 1, 2, 3, 4]);
  const [isShuffling, setIsShuffling] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Complete entrance sequence on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasLoaded(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const triggerShuffle = () => {
    if (isShuffling) return;
    setIsShuffling(true);

    // Cycle top card to back or shuffle deck indices
    setTimeout(() => {
      setDeck((prev) => {
        const next = [...prev];
        const first = next.shift();
        if (first !== undefined) next.push(first);
        return next;
      });
      setTimeout(() => {
        setIsShuffling(false);
      }, 600);
    }, 300);
  };

  return (
    <div id="hero-card-deck" className="relative w-full max-w-sm md:max-w-md lg:max-w-lg h-[420px] sm:h-[460px] md:h-[500px] flex flex-col items-center justify-center select-none perspective-1000">
      {/* Glow Backdrop */}
      <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 via-pink-500/20 to-indigo-600/30 rounded-3xl blur-2xl opacity-75 animate-pulse" />

      {/* Main Card Container Stack */}
      <div className="relative w-full h-full flex items-center justify-center">
        {deck.map((cardIndex, rank) => {
          const card = CARD_DATA[cardIndex];
          const isFront = rank === 0;
          const origin = FLY_IN_ORIGINS[cardIndex % FLY_IN_ORIGINS.length];

          // Compute visual hierarchy offsets
          // Front (rank 0): fully visible centered
          // Rank 1..4: offset right and up with scale decrease, rotation, and opacity reduction
          const offsetX = rank * 18; // px horizontal shift right
          const offsetY = -rank * 14; // px vertical shift up
          const scale = 1 - rank * 0.05;
          const rotateZ = rank * 3.5; // slight clockwise rotation for stack depth
          const opacity = Math.max(0.35, 1 - rank * 0.16);
          const zIndex = 50 - rank * 10;

          return (
            <motion.div
              key={card.id}
              initial={{
                x: origin.x,
                y: origin.y,
                scale: origin.scale,
                rotateZ: origin.rotateZ,
                rotateY: origin.rotateY,
                opacity: 0,
              }}
              animate={
                isShuffling
                  ? {
                    x: isFront ? 180 : offsetX + (rank % 2 === 0 ? 30 : -30),
                    y: isFront ? -40 : offsetY - 20,
                    scale: isFront ? 1.08 : scale * 0.95,
                    rotateZ: isFront ? -12 : rotateZ + 6,
                    opacity: opacity,
                    rotateY: isFront ? -25 : 0,
                  }
                  : {
                    x: offsetX,
                    y: offsetY,
                    scale: scale,
                    rotateZ: rotateZ,
                    rotateY: 0,
                    opacity: opacity,
                  }
              }
              transition={
                !hasLoaded
                  ? {
                      type: 'spring',
                      stiffness: 95,
                      damping: 14,
                      mass: 0.9,
                      delay: rank * 0.1,
                    }
                  : {
                      duration: isShuffling ? 0.5 : 0.7,
                      delay: 0,
                      type: 'spring',
                      stiffness: 140,
                      damping: 18,
                    }
              }
              onClick={() => isFront && triggerShuffle()}
              style={{ zIndex }}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[320px] md:w-[360px] h-[360px] sm:h-[400px] md:h-[430px] rounded-2xl p-4 cursor-pointer overflow-hidden border backdrop-blur-xl shadow-2xl transition-shadow duration-300 ${isFront
                ? 'border-purple-400/50 shadow-[0_20px_50px_rgba(168,85,247,0.4)] hover:border-pink-300/80 hover:shadow-[0_25px_60px_rgba(236,72,153,0.5)]'
                : 'border-white/10 shadow-lg'
                } bg-gradient-to-br from-[#1e1338]/90 via-[#2a1745]/85 to-[#120824]/95`}
            >
              {/* Card Image Container */}
              <div className="relative w-full h-[62%] rounded-xl overflow-hidden group">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b0d36] via-transparent to-black/20" />

                {/* Category Pill Tag */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-semibold text-purple-200 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" style={{ animationDuration: '4s' }} />
                  <span>{card.category}</span>
                </div>

                {/* Index Indicator */}
                <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-md bg-purple-900/80 backdrop-blur-md border border-purple-400/30 text-[11px] font-mono text-purple-200">
                  0{card.id} / 05
                </div>
              </div>

              {/* Card Body */}
              <div className="mt-4 flex flex-col justify-between h-[32%]">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide line-clamp-1">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-purple-200/80 mt-1">
                    {card.subtitle}
                  </p>
                </div>

                {/* Footer Bar */}
                <div className="flex items-center justify-between pt-2 border-t border-purple-500/20">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-pink-400">
                    {isFront ? 'Click Card to Shuffle' : `In Stack (#${rank + 1})`}
                  </span>
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.accent} animate-ping`} />
                </div>
              </div>

              {/* Shimmer Gloss Effect for Front Card */}
              {isFront && (
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Controls below card stack */}
      <div className="absolute -bottom-6 z-50 flex items-center gap-3">
        <button
          onClick={triggerShuffle}
          disabled={isShuffling}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs sm:text-sm shadow-xl shadow-purple-600/30 hover:shadow-pink-500/50 hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${isShuffling ? 'animate-spin' : ''}`} />
          <span>Shuffle Deck</span>
        </button>

        <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs text-purple-200">
          <Layers className="w-3.5 h-3.5 text-pink-400" />
          <span>5 Project Cards</span>
        </div>
      </div>
    </div>
  );
}
