import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'stats', label: 'Profiles' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionNav({ containerRef }) {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const root = containerRef?.current || null;

    const observerOptions = {
      root: root,
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0.2,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [containerRef]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Section Navigation"
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 items-end pointer-events-none"
    >
      {SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <div
            key={section.id}
            className="group relative flex items-center gap-2 pointer-events-auto cursor-pointer"
            onClick={() => scrollToSection(section.id)}
          >
            {/* LabelTooltip */}
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-md transition-all duration-300 shadow-md backdrop-blur-md ${
                isActive
                  ? 'opacity-100 translate-x-0 bg-purple-600 text-white'
                  : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-gray-900/80 text-gray-200'
              }`}
            >
              {section.label}
            </span>

            {/* Dot Indicator */}
            <div
              className={`relative flex items-center justify-center transition-all duration-300 ${
                isActive ? 'w-4 h-4' : 'w-3 h-3 group-hover:scale-125'
              }`}
            >
              {isActive && (
                <span className="absolute inset-0 rounded-full bg-purple-500/40 animate-ping" />
              )}
              <span
                className={`w-full h-full rounded-full transition-all duration-300 border ${
                  isActive
                    ? 'bg-purple-500 border-purple-300 scale-110 shadow-[0_0_10px_rgba(168,85,247,0.8)]'
                    : 'bg-gray-400/60 border-transparent hover:bg-purple-300'
                }`}
              />
            </div>
          </div>
        );
      })}
    </nav>
  );
}
