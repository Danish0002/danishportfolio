import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import HeroDeckNav from "./HeroDeckNav";
import { ArrowRight, Database, Bot, Code2, FileText } from "lucide-react";
import { useCardTransition } from "../../context/CardTransitionContext";

const awardVariants = {
  initial: { x: -60, opacity: 0 },
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, staggerChildren: 0.15 },
  },
};

const Hero = () => {
  const { triggerCardFlush } = useCardTransition();

  const ctaButtons = (
    <motion.div variants={awardVariants} className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5 sm:pt-1">
      <button
        onClick={() => triggerCardFlush({
          id: 'projects',
          label: 'Projects',
          tag: 'Works',
          emoji: '🚀',
          image: '/Cards/projects.png',
          accent: 'from-sky-500 to-blue-600',
          description: 'Data, AI & Full-Stack Apps',
        })}
        className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-medium text-xs sm:text-sm shadow-lg shadow-sky-300/40 hover:shadow-blue-400/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
      >
        <span>Explore Projects</span>
        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>
      <button
        onClick={() => triggerCardFlush({
          id: 'contact',
          label: 'Contact',
          tag: 'Connect',
          emoji: '✉️',
          image: '/Cards/contact.png',
          accent: 'from-blue-500 to-cyan-500',
          description: 'Get In Touch',
        })}
        className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-medium text-xs sm:text-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
      >
        <span>Contact Me</span>
      </button>
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-medium text-xs sm:text-sm hover:-translate-y-0.5 transition-all duration-200"
      >
        <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500" />
        <span>Download CV</span>
      </a>
    </motion.div>
  );

  const statsSection = (
    <motion.div variants={awardVariants} className="grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm max-w-lg w-full">
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
        <span className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">3+</span>
        <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Years Exp.</span>
      </div>
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left border-x border-slate-200 px-2 sm:px-3">
        <span className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">15+</span>
        <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Solutions Built</span>
      </div>
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left pl-1">
        <span className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">100%</span>
        <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">End-to-End</span>
      </div>
    </motion.div>
  );

  const techBadges = (
    <motion.div variants={awardVariants} className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 sm:pt-2 text-xs text-slate-600">
      <span className="font-semibold text-slate-500 uppercase tracking-wider text-[10px] sm:text-[11px] mr-0.5 sm:mr-1">Specialties:</span>
      <span className="px-2 py-1 sm:px-2.5 sm:py-1 rounded-md bg-sky-50 border border-sky-200 text-sky-700 flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs">
        <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-500" /> Databricks • Snowflake • PySpark
      </span>
      <span className="px-2 py-1 sm:px-2.5 sm:py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs">
        <Bot className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-500" /> LangGraph • LLMs & AI Systems
      </span>
      <span className="px-2 py-1 sm:px-2.5 sm:py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs">
        <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500" /> React • Node.js • APIs
      </span>
    </motion.div>
  );

  return (
    <section id="hero" className="relative w-full min-h-[100dvh] snap-start snap-always overflow-hidden bg-white px-4 sm:px-8 pt-4 pb-8 sm:py-12 lg:py-0 flex items-center justify-center">

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e912_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e912_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Soft ambient glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-sky-200/40 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-blue-200/35 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-2 xs:pt-4 sm:pt-10 lg:py-0">

        {/* Mobile / Tablet Layout (<lg): Heading (Left) + Nav (Right) -> Card Stack -> CTAs -> Info */}
        <div className="flex lg:hidden flex-col items-center text-left space-y-3 xs:space-y-4 sm:space-y-6">
          {/* 1. Heading & Typewriter (positioned left with right clearance for floating nav button) */}
          <motion.div
            variants={awardVariants}
            initial="initial"
            animate="animate"
            className="w-full pr-20 xs:pr-24 sm:pr-28 space-y-1 sm:space-y-2"
          >
            <h1 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Hey there, <br />
              I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400">Danish Alam!</span>
            </h1>
            <div className="text-sm xs:text-base sm:text-xl font-semibold min-h-[28px] xs:min-h-[32px] sm:min-h-[36px] flex items-center gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
              <span className="text-slate-500">I build</span>
              <TypeAnimation
                sequence={[
                  'Modern Data Pipelines & Lakehouses', 2200,
                  'Databricks, Snowflake & PySpark', 2200,
                  'Agentic AI & LLMs (LangGraph)', 2200,
                  'End-to-End Intelligent Data Apps', 2200,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400 font-bold"
              />
            </div>
          </motion.div>

          {/* 2. Interactive 3D Card Stack */}
          <div className="w-full flex justify-center items-center py-0.5 sm:py-1">
            <HeroDeckNav />
          </div>

          {/* 3. CTA Action Buttons & Details */}
          <motion.div
            variants={awardVariants}
            initial="initial"
            animate="animate"
            className="w-full flex flex-col items-start space-y-3 sm:space-y-4"
          >
            {ctaButtons}

            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light max-w-lg">
              Analyst & Data Engineer specializing in modern data engineering, AI, and intelligent data solutions. Delivering scalable pipelines with Databricks & Snowflake, agentic AI workflows with LangGraph & LLMs, and end-to-end full-stack applications.
            </p>

            {statsSection}
            {techBadges}
          </motion.div>
        </div>

        {/* Desktop 2-Column Layout (>=lg) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            variants={awardVariants}
            initial="initial"
            animate="animate"
            className="lg:col-span-6 flex flex-col justify-center space-y-6 text-left"
          >
            {/* Heading */}
            <motion.div variants={awardVariants} className="space-y-2">
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Hey there, <br />
                I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400">Danish Alam!</span>
              </h1>
              <div className="text-2xl font-semibold min-h-[36px] flex items-center gap-2 pt-1">
                <span className="text-slate-500">I build</span>
                <TypeAnimation
                  sequence={[
                    'Modern Data Pipelines & Lakehouses', 2200,
                    'Databricks, Snowflake & PySpark', 2200,
                    'Agentic AI & LLMs (LangGraph)', 2200,
                    'End-to-End Intelligent Data Apps', 2200,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-sky-400 font-bold"
                />
              </div>
            </motion.div>

            {/* Description */}
            <motion.p variants={awardVariants} className="text-slate-500 text-base leading-relaxed font-light max-w-lg">
              Analyst & Data Engineer specializing in modern data engineering, AI, and intelligent data solutions. Delivering scalable pipelines with Databricks & Snowflake, agentic AI workflows with LangGraph & LLMs, and end-to-end full-stack applications.
            </motion.p>

            {/* CTAs */}
            {ctaButtons}

            {/* Stats */}
            {statsSection}

            {/* Tech Badges */}
            {techBadges}
          </motion.div>

          {/* Right Column: Interactive Navigation Deck */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <HeroDeckNav />
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
