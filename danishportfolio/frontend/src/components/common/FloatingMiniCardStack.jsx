import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, Layers, ChevronRight } from 'lucide-react';

const CARD_DATA = [
  {
    id: 1,
    title: "Full-Stack Web Platforms",
    subtitle: "React • Node.js • Next.js",
    category: "Featured Work",
    image: "/Cards/card1.jpg",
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

export default function FloatingMiniCardStack({ containerRef }) {
  const [isVisible, setIsVisible] = useState(false);
  const [deck, setDeck] = useState([0, 1, 2, 3, 4]);
  const [isShuffling, setIsShuffling] = useState(false);

  useEffect(() => {
    const root = containerRef?.current || null;
    const heroEl = document.getElementById('hero');

    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show mini card stack when hero section is not intersecting (scrolled away)
        setIsVisible(!entry.isIntersecting);
      },
      {
        root: root,
        threshold: 0.15,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [containerRef]);

  const triggerShuffle = (e) => {
    e?.stopPropagation();
    if (isShuffling) return;
    setIsShuffling(true);

    setTimeout(() => {
      setDeck((prev) => {
        const next = [...prev];
        const first = next.shift();
        if (first !== undefined) next.push(first);
        return next;
      });
      setTimeout(() => {
        setIsShuffling(false);
      }, 400);
    }, 200);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, x: 50, y: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, x: 50, y: -20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 select-none group"
        >
          {/* Main Mini Container */}
          <div
            onClick={triggerShuffle}
            title="Click to shuffle cards"
            className="relative w-36 h-48 sm:w-44 sm:h-56 p-2 rounded-2xl bg-[#180a32]/90 border border-purple-500/40 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] cursor-pointer hover:border-pink-400/60 hover:shadow-[0_12px_35px_rgba(168,85,247,0.4)] transition-all duration-300 flex flex-col justify-between"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/30 via-pink-500/30 to-indigo-600/30 rounded-2xl blur-md opacity-70 group-hover:opacity-100 transition-opacity -z-10" />

            {/* Stack Visual Layers */}
            <div className="relative w-full h-[70%] rounded-xl overflow-hidden">
              {deck.slice(0, 3).map((cardIndex, rank) => {
                const card = CARD_DATA[cardIndex];
                const isFront = rank === 0;

                const offsetX = -rank * 6;
                const offsetY = -rank * 5;
                const scale = 1 - rank * 0.06;
                const zIndex = 30 - rank * 10;
                const opacity = isFront ? 1 : 0.6 - rank * 0.2;

                return (
                  <motion.div
                    key={card.id}
                    animate={
                      isShuffling && isFront
                        ? { x: -80, rotateZ: -15, opacity: 0 }
                        : { x: offsetX, y: offsetY, scale, opacity }
                    }
                    transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
                    style={{ zIndex }}
                    className={`absolute inset-0 rounded-xl overflow-hidden border ${
                      isFront ? 'border-purple-400/40 shadow-md' : 'border-white/10'
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Index Badge for Front Card */}
                    {isFront && (
                      <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-md border border-white/20 text-[9px] font-mono text-purple-200">
                        0{card.id}/05
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Card Info & Controls Footer */}
            <div className="mt-1 flex flex-col justify-between flex-1">
              <div className="leading-tight">
                <h4 className="text-[11px] sm:text-xs font-bold text-white line-clamp-1 group-hover:text-pink-300 transition-colors">
                  {CARD_DATA[deck[0]].title}
                </h4>
                <p className="text-[9px] sm:text-[10px] text-purple-300/80 font-medium line-clamp-1">
                  {CARD_DATA[deck[0]].category}
                </p>
              </div>

              {/* Shuffle Bar Indicator */}
              <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[9px] text-gray-300">
                <span className="flex items-center gap-1 font-semibold text-purple-300">
                  <RefreshCw className={`w-2.5 h-2.5 ${isShuffling ? 'animate-spin' : ''}`} />
                  Shuffle
                </span>
                <span className="text-[8px] text-pink-400 font-mono">NEXT &rarr;</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
