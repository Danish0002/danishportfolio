import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Sparkles, Code2, Smartphone, Database } from 'lucide-react';

const CARD_DATA = {
  card2: {
    id: 2,
    title: "Mobile App Architecture",
    subtitle: "Android • Cross-Platform",
    category: "Mobile App",
    image: "/Cards/trainee.png",
    accent: "from-pink-500 to-rose-600",
    badge: "Trainee Focus",
  },
  card3: {
    id: 3,
    title: "Real-Time Data Dashboards",
    subtitle: "Vite • Tailwind • OpenWeather",
    category: "Web App",
    image: "/Cards/analyst.png",
    accent: "from-blue-500 to-cyan-600",
    badge: "Analyst Core",
  },
};

export default function Card3DTransition({ containerRef }) {
  const [positions, setPositions] = useState(null);
  const [viewportHeight, setViewportHeight] = useState(0);

  const { scrollY } = useScroll({ container: containerRef });

  // Update element coordinates on resize/mount
  const measurePositions = () => {
    if (typeof window === 'undefined') return;

    const deckEl = document.getElementById('hero-card-deck');
    const analystTargetEl = document.getElementById('target-card-analyst');
    const traineeTargetEl = document.getElementById('target-card-trainee');
    const container = containerRef?.current;

    if (deckEl && analystTargetEl && traineeTargetEl && container) {
      const containerScrollTop = container.scrollTop;
      const vh = window.innerHeight;
      setViewportHeight(vh);

      const deckRect = deckEl.getBoundingClientRect();
      const analystRect = analystTargetEl.getBoundingClientRect();
      const traineeRect = traineeTargetEl.getBoundingClientRect();

      setPositions({
        deck: {
          x: deckRect.left,
          y: deckRect.top + containerScrollTop,
          w: deckRect.width,
          h: deckRect.height,
        },
        analyst: {
          x: analystRect.left,
          y: analystRect.top + containerScrollTop,
          w: analystRect.width,
          h: analystRect.height,
        },
        trainee: {
          x: traineeRect.left,
          y: traineeRect.top + containerScrollTop,
          w: traineeRect.width,
          h: traineeRect.height,
        },
      });
    }
  };

  useEffect(() => {
    measurePositions();
    const timer = setTimeout(measurePositions, 500);
    window.addEventListener('resize', measurePositions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', measurePositions);
    };
  }, [containerRef]);

  // Normalized transition progress from 0 (Hero) to 1 (Experience)
  const transitionProgress = useTransform(
    scrollY,
    [0, viewportHeight || 800],
    [0, 1]
  );

  const smoothProgress = useSpring(transitionProgress, {
    stiffness: 110,
    damping: 18,
    mass: 0.6,
  });

  // Overall visibility of floating transition layer
  const layerOpacity = useTransform(smoothProgress, [-0.1, 0.02, 0.98, 1.1], [0, 1, 1, 0]);

  // ----------------------------------------------------
  // CARD 2 TRANSITION: Stack Deck -> Trainee Card (Right)
  // ----------------------------------------------------
  const card2StartX = positions ? positions.deck.x + 18 : 0;
  const card2StartY = positions ? positions.deck.y - 14 : 0;
  const card2TargetX = positions ? positions.trainee.x : 0;
  const card2TargetY = positions ? positions.trainee.y : 0;

  // Midpoint arc offset for 3D trajectory
  const card2MidX = (card2StartX + card2TargetX) / 2 + 40;
  const card2MidY = (card2StartY + card2TargetY) / 2 - 20;

  const card2X = useTransform(smoothProgress, [0, 0.45, 1], [card2StartX, card2MidX, card2TargetX]);
  const card2Y = useTransform(smoothProgress, [0, 0.45, 1], [card2StartY, card2MidY, card2TargetY]);

  // 3D Depth Transforms for Card 2
  const card2Scale = useTransform(smoothProgress, [0, 0.4, 0.75, 1], [0.95, 1.18, 1.05, 1]);
  const card2RotateY = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [3.5, 26, 10, 0]);
  const card2RotateX = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [0, -22, -8, 0]);
  const card2RotateZ = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [3.5, 14, 4, 0]);
  const card2Width = useTransform(smoothProgress, [0, 1], [positions?.deck.w || 340, positions?.trainee.w || 160]);
  const card2Height = useTransform(smoothProgress, [0, 1], [positions?.deck.h || 400, positions?.trainee.h || 215]);

  // ----------------------------------------------------
  // CARD 3 TRANSITION: Stack Deck -> Analyst Card (Left)
  // ----------------------------------------------------
  const card3StartX = positions ? positions.deck.x + 36 : 0;
  const card3StartY = positions ? positions.deck.y - 28 : 0;
  const card3TargetX = positions ? positions.analyst.x : 0;
  const card3TargetY = positions ? positions.analyst.y : 0;

  // Midpoint arc offset for 3D trajectory
  const card3MidX = (card3StartX + card3TargetX) / 2 - 50;
  const card3MidY = (card3StartY + card3TargetY) / 2 - 30;

  const card3X = useTransform(smoothProgress, [0, 0.45, 1], [card3StartX, card3MidX, card3TargetX]);
  const card3Y = useTransform(smoothProgress, [0, 0.45, 1], [card3StartY, card3MidY, card3TargetY]);

  // 3D Depth Transforms for Card 3
  const card3Scale = useTransform(smoothProgress, [0, 0.4, 0.75, 1], [0.9, 1.18, 1.05, 1]);
  const card3RotateY = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [-3.5, -26, -10, 0]);
  const card3RotateX = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [0, -22, -8, 0]);
  const card3RotateZ = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [-3.5, -14, -4, 0]);
  const card3Width = useTransform(smoothProgress, [0, 1], [positions?.deck.w || 340, positions?.analyst.w || 160]);
  const card3Height = useTransform(smoothProgress, [0, 1], [positions?.deck.h || 400, positions?.analyst.h || 215]);

  if (!positions) return null;

  return (
    <motion.div
      style={{ opacity: layerOpacity }}
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden perspective-1000"
    >
      {/* ---------------- CARD 2 (MOBILE / TRAINEE) ---------------- */}
      <motion.div
        style={{
          left: card2X,
          top: card2Y,
          width: card2Width,
          height: card2Height,
          scale: card2Scale,
          rotateY: card2RotateY,
          rotateX: card2RotateX,
          rotateZ: card2RotateZ,
          transformStyle: 'preserve-3d',
        }}
        className="absolute rounded-xl p-1.5 overflow-hidden border border-pink-400/50 bg-gradient-to-br from-[#1e1338]/95 via-[#2a1745]/90 to-[#120824]/95 backdrop-blur-2xl shadow-[0_25px_60px_rgba(236,72,153,0.5)] transition-shadow duration-300"
      >
        <div className="relative w-full h-full rounded-lg overflow-hidden">
          <img
            src={CARD_DATA.card2.image}
            alt={CARD_DATA.card2.title}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b0d36]/80 via-transparent to-black/30" />
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-pink-400/30 text-[10px] font-semibold text-pink-200">
            <Smartphone className="w-3 h-3 text-pink-400" />
            <span>{CARD_DATA.card2.category}</span>
          </div>
          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-purple-900/80 border border-purple-400/30 text-[9px] font-mono text-purple-200">
            02 / 05
          </div>
          <div className="absolute bottom-2 right-2">
            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 animate-ping" />
          </div>
        </div>
      </motion.div>

      {/* ---------------- CARD 3 (ANALYST / WEB DATA) ---------------- */}
      <motion.div
        style={{
          left: card3X,
          top: card3Y,
          width: card3Width,
          height: card3Height,
          scale: card3Scale,
          rotateY: card3RotateY,
          rotateX: card3RotateX,
          rotateZ: card3RotateZ,
          transformStyle: 'preserve-3d',
        }}
        className="absolute rounded-xl p-1.5 overflow-hidden border border-purple-400/50 bg-gradient-to-br from-[#1e1338]/95 via-[#2a1745]/90 to-[#120824]/95 backdrop-blur-2xl shadow-[0_25px_60px_rgba(168,85,247,0.5)] transition-shadow duration-300"
      >
        <div className="relative w-full h-full rounded-lg overflow-hidden">
          <img
            src={CARD_DATA.card3.image}
            alt={CARD_DATA.card3.title}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b0d36]/80 via-transparent to-black/30" />
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-purple-400/30 text-[10px] font-semibold text-purple-200">
            <Database className="w-3 h-3 text-purple-400" />
            <span>{CARD_DATA.card3.category}</span>
          </div>
          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-purple-900/80 border border-purple-400/30 text-[9px] font-mono text-purple-200">
            03 / 05
          </div>
          <div className="absolute bottom-2 right-2">
            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-600 animate-ping" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
