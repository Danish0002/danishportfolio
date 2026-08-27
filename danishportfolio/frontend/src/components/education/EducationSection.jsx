import React, { useRef } from 'react';
import { GraduationCap, Sparkles, Calendar, Award, BookOpen, CheckCircle2, School, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const educationData = [
  {
    id: 1,
    title: 'B.Tech in Computer Science & Engineering',
    school: 'Lovely Professional University',
    location: 'Punjab, India',
    time: 'Aug 2022 – Present',
    score: 'CGPA: 8.04 / 10',
    percentage: 80.4,
    status: 'In Progress',
    icon: GraduationCap,
    accent: 'from-sky-500 to-blue-600',
    borderColor: 'border-sky-200 hover:border-sky-400',
    glowColor: 'rgba(14, 165, 233, 0.28)',
    tagColor: 'bg-sky-50 text-sky-700 border-sky-200',
    image: '/Cards/education.png',
    highlights: [
      'Core focus on Data Structures, Algorithms, Cloud Architecture & Full-Stack Systems.',
      'Active developer in software engineering projects and hackathons.',
    ],
    skills: ['DSA', 'Web Technologies', 'Cloud & DB', 'AI Systems'],
  },
  {
    id: 2,
    title: 'Higher Secondary (Intermediate / 12th)',
    school: 'Kanksa High School',
    location: 'Prayagpur, WB, India',
    time: 'Apr 2015 – Mar 2017',
    score: 'Score: 77.6%',
    percentage: 77.6,
    status: 'Completed',
    icon: BookOpen,
    accent: 'from-blue-500 to-indigo-600',
    borderColor: 'border-blue-200 hover:border-blue-400',
    glowColor: 'rgba(59, 130, 246, 0.24)',
    tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
    image: '/Cards/card2.png',
    highlights: [
      'Science Stream with high focus in Mathematics, Physics & Computer Science.',
      'Developed strong analytical and computational foundations.',
    ],
    skills: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
  },
  {
    id: 3,
    title: 'Secondary Education (Matriculation / 10th)',
    school: 'Ramkrishna Ashram Vidyapith',
    location: 'Prayagpur, WB, India',
    time: 'Apr 2010 – Mar 2015',
    score: 'Score: 89.0% (Distinction)',
    percentage: 89.0,
    status: 'Completed',
    icon: Award,
    accent: 'from-indigo-500 to-sky-600',
    borderColor: 'border-indigo-200 hover:border-indigo-400',
    glowColor: 'rgba(99, 102, 241, 0.24)',
    tagColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    image: '/Cards/card3.png',
    highlights: [
      'Graduated with honors and distinction across core subjects.',
      'Ranked among top performers with academic excellence awards.',
    ],
    skills: ['General Sciences', 'Mathematics', 'Languages', 'Social Studies'],
  },
];

const spiralCardVariants = {
  hidden: (isLeft) => ({
    opacity: 0,
    x: isLeft ? 280 : -280, // Starts on opposite upper side of timeline
    y: -190,               // Upper starting position for flying down
    scale: 0.5,
    rotate: isLeft ? 32 : -32,    // Spiral arc curvature
    rotateY: isLeft ? 55 : -55,  // 3D Y-axis spin around timeline axis
    rotateX: -25,                // 3D perspective tilt
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    rotateY: 0,
    rotateX: 0,
    transition: {
      type: 'spring',
      stiffness: 75,
      damping: 14,
      mass: 0.9,
    },
  },
};

function EducationCardItem({ edu, index }) {
  const isLeft = index % 2 === 0;
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { amount: 0.2 });
  const IconComponent = edu.icon;

  return (
    <div ref={itemRef} className="relative flex flex-col md:flex-row items-center">
      {/* Timeline Center Node Pin (Desktop) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center">
        <motion.div
          animate={isInView ? { scale: [0, 1.3, 1], rotate: [0, 360, 0] } : { scale: 0.6, rotate: -180 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          whileHover={{ scale: 1.25, rotate: 10 }}
          className="w-12 h-12 rounded-full bg-white border-2 border-sky-400 flex items-center justify-center shadow-lg transition-transform duration-300 cursor-pointer"
          style={{ boxShadow: `0 0 20px ${edu.glowColor}` }}
        >
          <IconComponent className="w-5 h-5 text-sky-600" />
        </motion.div>

        {edu.status === 'In Progress' && (
          <span className="absolute w-14 h-14 rounded-full bg-sky-400/25 animate-ping pointer-events-none" />
        )}
      </div>

      {/* Outer Animated Spiral Card Wrapper */}
      <motion.div
        custom={isLeft}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={spiralCardVariants}
        className={`w-full md:w-[calc(50%-3rem)] ${
          isLeft ? 'md:mr-auto' : 'md:ml-auto'
        }`}
      >
        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className={`relative group p-6 rounded-2xl bg-white/95 border ${edu.borderColor} transition-all duration-300 shadow-lg hover:shadow-2xl backdrop-blur-xl`}
        >
          {/* Ambient card accent glow */}
          <div
            className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm bg-gradient-to-r from-sky-400/20 to-blue-500/20"
          />

          {/* Header Row: School Badge & Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
              <School className="w-3.5 h-3.5 text-sky-500" />
              {edu.school}
            </span>

            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
              <Calendar className="w-3 h-3 text-sky-500" />
              <span>{edu.time}</span>
            </div>
          </div>

          {/* Degree Title */}
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors flex items-center gap-2">
            <span>{edu.title}</span>
          </h3>

          {/* Location subtitle */}
          <div className="flex items-center gap-1 text-xs text-slate-500 mt-1 mb-3">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{edu.location}</span>
          </div>

          {/* Score Indicator with mini progress bar */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 mb-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
              <span className="flex items-center gap-1 text-sky-700">
                <Award className="w-3.5 h-3.5 text-sky-500" />
                Academic Grade
              </span>
              <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                {edu.score}
              </span>
            </div>
            {/* Visual score progress track */}
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: isInView ? `${edu.percentage}%` : 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className={`h-full bg-gradient-to-r ${edu.accent} rounded-full`}
              />
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-1.5 mb-4">
            {edu.highlights.map((highlight, hIdx) => (
              <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          {/* Skill / Subject Badges */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
            {edu.skills.map((skill, sIdx) => (
              <span
                key={sIdx}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium ${edu.tagColor} transition-transform duration-200 hover:scale-105`}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function EducationSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%']);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative w-full min-h-screen snap-start snap-always overflow-hidden bg-white pt-10 pb-16 px-4 sm:px-8 md:px-12 flex flex-col items-center text-slate-900 perspective-1000"
    >
      {/* Ambient Atmospheric Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sky-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e90d_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90d_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 space-y-3"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600">Journey</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-light">
            Formal qualifications, technical foundation, and milestones.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative w-full">
          {/* Central Vertical Timeline Track */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-slate-200/90 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(56,189,248,0.6)]"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline Nodes & Cards */}
          <div className="space-y-12 md:space-y-16">
            {educationData.map((edu, index) => (
              <EducationCardItem key={edu.id} edu={edu} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
