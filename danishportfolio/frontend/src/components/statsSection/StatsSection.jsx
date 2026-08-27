import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import LeetCodeCard from '../leetcode/LeetCodeCard';
import DevStatsCard from '../github/DevStatsCard';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const leftCardVariants = {
  hidden: {
    opacity: 0,
    x: -160,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const rightCardVariants = {
  hidden: {
    opacity: 0,
    x: 160,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-100px' });

  return (
    <section id="stats" ref={ref} className="relative min-h-screen snap-start snap-always flex flex-col items-center px-4 pt-6 pb-12 bg-white overflow-hidden text-slate-900 justify-center">
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sky-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e90d_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90d_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <motion.div
        className="w-full max-w-6xl flex flex-col items-center gap-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        <motion.div variants={headingVariants} className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-amber-500">Profiles</span>
          </h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm sm:text-base">
            Coding statistics, problem solving milestones, and GitHub contribution history.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6 w-full justify-center items-stretch max-w-5xl">
          <motion.div
            className="flex-1 min-w-[300px] flex"
            variants={leftCardVariants}
          >
            <LeetCodeCard />
          </motion.div>
          <motion.div
            className="flex-1 min-w-[300px] flex"
            variants={rightCardVariants}
          >
            <DevStatsCard />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}



