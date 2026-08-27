import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import ProjectCard from "./ProjectCard";
import projects from "./projectsData";
import { Brain, Code2, Globe, Smartphone, LayoutGrid } from "lucide-react";

const filterCategories = [
  { id: "datascience", label: "Data Science & AI", icon: Brain },
  { id: "fullstack", label: "Full Stack", icon: Code2 },
  { id: "web", label: "Web", icon: Globe },
  { id: "android", label: "Android", icon: Smartphone },
  { id: "all", label: "All Projects", icon: LayoutGrid },
];

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const cardVariants = {
  hidden: (custom) => ({
    opacity: 0,
    y: custom.initialY || 110,
    x: custom.initialX || 0,
    rotate: custom.initialRotate || 0,
    rotateX: custom.initialRotateX || 0,
    rotateY: custom.initialRotateY || 0,
    scale: 0.65,
    filter: "blur(4px)",
  }),
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 170,
      damping: 18,
      mass: 0.85,
      delay: Math.min(custom.index * 0.08, 0.45),
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.8,
    rotate: 15,
    y: 30,
    filter: "blur(4px)",
    transition: { duration: 0.25 },
  },
};

const ProjectSection = () => {
  const [activeFilter, setActiveFilter] = useState("datascience");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.15, once: false });

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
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
        whileInView="show"
        viewport={{ amount: 0.3, once: false }}
        className="text-center mb-8 space-y-3 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400">Projects</span>
        </h2>
        <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-light">
          Explore my software applications across Full Stack engineering, Data Science & AI, and Web & Mobile development.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 relative z-10">
        {filterCategories.map((category) => {
          const Icon = category.icon;
          const isActive = activeFilter === category.id;
          const count =
            category.id === "all"
              ? projects.length
              : projects.filter((p) => p.category === category.id).length;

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

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 [perspective:1200px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const colMod = index % 3; // 0 = left, 1 = center, 2 = right
            // Vortex swirl trajectory calculation
            const initialX = colMod === 0 ? -80 : colMod === 2 ? 80 : 0;
            const initialY = 110 + (index % 2) * 25;
            const initialRotate = colMod === 0 ? -35 : colMod === 2 ? 35 : (index % 2 === 0 ? -18 : 18);
            const initialRotateX = 25;
            const initialRotateY = colMod === 0 ? -20 : colMod === 2 ? 20 : 0;
            const custom = { initialX, initialY, initialRotate, initialRotateX, initialRotateY, index };

            return (
              <motion.div
                key={`${activeFilter}-${project.id}`}
                layout
                custom={custom}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                exit="exit"
              >
                <ProjectCard {...project} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default ProjectSection;
