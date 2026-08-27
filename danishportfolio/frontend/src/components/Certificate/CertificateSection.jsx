import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import CertificateCard from "./CertificateCard";
import certificates from "./certificatesData";
import { Sparkles, Brain, Database, Code2, Cloud, LayoutGrid } from "lucide-react";

const filterCategories = [
  { id: "ai", label: "AI Certifications", icon: Brain },
  { id: "datascience", label: "Data Science", icon: Database },
  { id: "webdev", label: "Web Development", icon: Code2 },
  { id: "cloud", label: "Cloud & Systems", icon: Cloud },
  { id: "all", label: "All Certifications", icon: LayoutGrid },
];

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Computes the coordinate offset so all cards originate from a single central deck
const getDeckOffset = (index, total) => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const isTablet = typeof window !== "undefined" && window.innerWidth < 1280;

  if (isMobile) {
    return {
      x: 0,
      y: -60 - index * 15,
      rotate: (index % 2 === 0 ? -1 : 1) * (4 + index * 2),
      scale: 0.85,
    };
  }

  if (total === 2) {
    const isFirst = index === 0;
    const xDist = isTablet ? 170 : 210;
    return {
      x: isFirst ? xDist : -xDist,
      y: -50,
      rotate: isFirst ? -7 : 7,
      scale: 0.82,
    };
  }

  const cols = isTablet ? 2 : 4;
  const col = index % cols;
  const row = Math.floor(index / cols);

  const colOffsets = isTablet
    ? [170, -170]
    : [360, 120, -120, -360];
  const colRotates = isTablet
    ? [-6, 6]
    : [-9, -3, 3, 9];

  const yOffset = -50 - row * (isTablet ? 320 : 270);

  return {
    x: colOffsets[col] ?? 0,
    y: yOffset,
    rotate: colRotates[col] ?? 0,
    scale: 0.8,
  };
};

const cardVariants = {
  hidden: (custom) => ({
    opacity: 0,
    x: custom.x,
    y: custom.y,
    rotate: custom.rotate,
    scale: custom.scale,
  }),
  visible: (custom) => ({
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 210,
      damping: 18,
      mass: 0.75,
      delay: 0.12 + custom.index * 0.08,
    },
  }),
  exit: (custom) => ({
    opacity: 0,
    scale: 0.8,
    x: custom.x * 0.3,
    y: -30,
    transition: { duration: 0.2 },
  }),
};

const CertificateSection = () => {
  const [activeFilter, setActiveFilter] = useState("ai");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });

  const filteredCertificates =
    activeFilter === "all"
      ? certificates
      : certificates.filter((cert) => cert.category === activeFilter);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative w-full min-h-screen snap-start snap-always flex flex-col items-center px-4 sm:px-8 pt-10 pb-16 bg-white text-slate-900 overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sky-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e90d_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90d_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Header */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="text-center mb-8 space-y-3 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400">Certificates</span>
        </h2>
        <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-light">
          Verified professional credentials across AI, Data Science, Web Engineering, and Cloud Architecture.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 relative z-10">
        {filterCategories.map((category) => {
          const Icon = category.icon;
          const isActive = activeFilter === category.id;
          const count =
            category.id === "all"
              ? certificates.length
              : certificates.filter((c) => c.category === category.id).length;

          return (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 select-none ${
                isActive
                  ? "text-sky-700 bg-sky-50 border border-sky-300 shadow-md scale-105"
                  : "text-slate-600 bg-slate-50/80 border border-slate-200 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-sky-600" : "text-slate-400"}`} />
              <span>{category.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                  isActive
                    ? "bg-sky-500 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Certificates Grid */}
      <motion.div
        key={activeFilter}
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10 w-full max-w-7xl justify-center"
      >
        <AnimatePresence mode="popLayout">
          {filteredCertificates.map((cert, index) => {
            const custom = {
              ...getDeckOffset(index, filteredCertificates.length),
              index,
            };

            return (
              <motion.div
                key={`${activeFilter}-${cert.id}`}
                layout
                custom={custom}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                exit="exit"
              >
                <CertificateCard cert={cert} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default CertificateSection;
