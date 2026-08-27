import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  Building2,
  Sparkles,
  CheckCircle2,
  Database,
  Bot,
  MapPin,
  ArrowUpRight,
  TrendingUp,
  Code2,
} from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Analyst & Data Engineer',
    type: 'Full-Time',
    company: 'Fresh Gravity',
    location: 'India',
    period: 'Jun 2026 – Present',
    isCurrent: true,
    card: {
      id: 3,
      title: 'Data Pipelines & AI Systems',
      subtitle: 'Databricks • Snowflake • PySpark • LLMs',
      category: 'Data & AI Engineering',
      image: '/Cards/analyst.png',
      accent: 'from-sky-400 via-blue-500 to-indigo-600',
      icon: Database,
    },
    description:
      'Working as an Analyst & Data Engineer, building scalable data pipelines, distributed processing frameworks, and modern lakehouse architectures with Databricks and Snowflake, while integrating agentic AI workflows with LangGraph and LLMs.',
    skills: ['Databricks', 'Snowflake', 'PySpark', 'Python & SQL', 'LangGraph / LangChain', 'Data Pipelines', 'React / Node.js'],
    highlights: [
      'Engineered scalable data processing pipelines and lakehouse frameworks leveraging PySpark, Databricks, and Snowflake.',
      'Designed and deployed agentic AI workflows, LLM integrations, and intelligent automation using LangChain and LangGraph.',
      'Built end-to-end data solutions connecting robust data pipelines, backend APIs, and modern full-stack web applications.',
    ],
    borderColor: 'border-sky-200 hover:border-sky-400',
    glowColor: 'rgba(14, 165, 233, 0.28)',
  },
  {
    id: 2,
    role: 'Trainee Engineer',
    type: 'Internship / Training',
    company: 'Fresh Gravity',
    location: 'India',
    period: 'Jan 2026 – May 2026',
    isCurrent: false,
    card: {
      id: 2,
      title: 'Data & Software Engineering',
      subtitle: 'Python • SQL • React • APIs',
      category: 'Engineering Training',
      image: '/Cards/trainee.png',
      accent: 'from-blue-500 via-indigo-500 to-sky-500',
      icon: Code2,
    },
    description:
      'Underwent intensive engineering training focused on core data engineering principles, relational databases, data transformation pipelines, and full-stack software development.',
    skills: ['Python', 'SQL & Databases', 'ETL Pipelines', 'React.js', 'Node.js & APIs', 'Git Workflows'],
    highlights: [
      'Mastered data processing fundamentals, building and optimizing complex SQL queries and automated Python scripts.',
      'Constructed prototype full-stack data applications with React.js, Node.js, and RESTful API integrations.',
      'Demonstrated high problem-solving velocity in data architecture and pipeline design, leading to direct promotion to Analyst.',
    ],
    borderColor: 'border-blue-200 hover:border-blue-400',
    glowColor: 'rgba(59, 130, 246, 0.24)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: (isLeft) => ({
    opacity: 0,
    x: isLeft ? -60 : 60,
    y: 35,
    rotateY: isLeft ? 10 : -10,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotateY: 0,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 18,
      duration: 0.7,
    },
  },
};

const innerCardVariants = {
  hidden: (isLeft) => ({
    opacity: 0,
    x: isLeft ? 280 : -280,
    y: 20,
    scale: 0.82,
    rotate: isLeft ? 6 : -6,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 95,
      damping: 16,
      mass: 0.85,
      delay: 0.12,
    },
  },
};

function ExperienceCardItem({ exp, index }) {
  const isLeft = index % 2 === 0;
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { amount: 0.2 });

  return (
    <div ref={itemRef} className="relative flex flex-col md:flex-row items-center">
      {/* Timeline Center Marker */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center">
        <motion.div
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0.5 }}
          whileHover={{ scale: 1.25, rotate: 10 }}
          className="w-12 h-12 rounded-full bg-white border-2 border-sky-400 flex items-center justify-center shadow-lg transition-transform duration-300 cursor-pointer"
          style={{ boxShadow: `0 0 20px ${exp.glowColor}` }}
        >
          <Briefcase className="w-5 h-5 text-sky-600" />
        </motion.div>

        {exp.isCurrent && (
          <span className="absolute w-14 h-14 rounded-full bg-sky-400/25 animate-ping pointer-events-none" />
        )}
      </div>

      {/* Outer Timeline Card Wrapper */}
      <motion.div
        custom={isLeft}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={cardVariants}
        className={`w-full md:w-[calc(50%-2rem)] lg:w-[calc(50%-2.5rem)] xl:w-[calc(50%-3rem)] ${
          isLeft ? 'md:mr-auto' : 'md:ml-auto'
        }`}
      >
        <motion.div
          whileHover={{ y: -5, scale: 1.012 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className={`relative group p-4 sm:p-5 lg:p-6 rounded-2xl bg-white/95 border ${exp.borderColor} transition-all duration-300 shadow-md hover:shadow-2xl backdrop-blur-xl`}
        >
          {/* Ambient card glow */}
          <div
            className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm bg-gradient-to-r from-sky-400/20 to-blue-500/20"
          />

          {/* Split Layout: Responsive Image (Left/Centered), Content (Right) */}
          <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-3.5 sm:gap-4 lg:gap-5 xl:gap-6">
            
            {/* LEFT COLUMN: Proportional Visual Preview Card */}
            <motion.div
              custom={isLeft}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={innerCardVariants}
              className="relative w-[150px] xs:w-[170px] sm:w-[160px] md:w-[125px] lg:w-[155px] xl:w-[190px] h-[225px] xs:h-[255px] sm:h-[245px] md:h-[195px] lg:h-[240px] xl:h-[295px] shrink-0 mx-auto sm:mx-0 self-center my-auto rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md group-hover:border-sky-300 transition-all duration-300 select-none p-1 sm:p-1.5"
            >
              <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={exp.card.image}
                  alt={exp.card.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
                />
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Role Details & Highlights with Dynamically Scaled Typography */}
            <div className="flex-1 flex flex-col justify-between space-y-2 sm:space-y-2.5 lg:space-y-3.5 min-w-0">
              
              {/* Role & Company Header */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] lg:text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                      <Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-500" />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] sm:text-[11px] text-slate-500">
                      <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Period Badge */}
                  <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-slate-600 bg-slate-50 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-slate-200 shrink-0">
                    <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-sky-500" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg md:text-base lg:text-xl xl:text-2xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors flex items-center flex-wrap gap-1.5">
                  <span>{exp.role}</span>
                  {exp.isCurrent ? (
                    <span className="px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] uppercase font-bold tracking-wider rounded-md bg-emerald-50 text-emerald-700 border border-emerald-300">
                      Current Role
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] uppercase font-bold tracking-wider rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                      <TrendingUp className="w-2.5 h-2.5 text-blue-500" /> Promoted
                    </span>
                  )}
                </h3>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-[11px] sm:text-xs md:text-[11px] lg:text-xs xl:text-sm leading-relaxed font-light">
                {exp.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1 sm:space-y-1.5">
                {exp.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-xs md:text-[11px] lg:text-xs xl:text-sm text-slate-600 leading-snug lg:leading-relaxed font-light">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech / Skill Tags */}
              <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-2 sm:pt-2.5 lg:pt-3 border-t border-slate-100">
                {exp.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-1.5 sm:px-2 lg:px-2.5 py-0.5 rounded-md text-[9px] sm:text-[10px] lg:text-[11px] font-medium bg-sky-50 text-sky-700 border border-sky-200 hover:border-sky-300 hover:scale-105 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full min-h-screen snap-start snap-always overflow-hidden bg-white pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 px-3 xs:px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center text-slate-900 perspective-1000"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-sky-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e90d_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90d_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 sm:mb-8 md:mb-10 space-y-1.5 sm:space-y-2.5"
        >
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600">Experience</span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm md:text-base max-w-xl mx-auto font-light">
            My professional milestones, engineering roles, and enterprise contributions.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative w-full">
          {/* Central Vertical Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-slate-200/90 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(56,189,248,0.6)]"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline Entries */}
          <div className="space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-14">
            {experiences.map((exp, index) => (
              <ExperienceCardItem key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
