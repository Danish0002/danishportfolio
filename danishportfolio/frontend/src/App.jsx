import React, { useRef } from 'react';
import ProjectSection from './components/projects/ProjectSection';
import EducationSection from './components/education/EducationSection';
import Contact from './components/contact/Contact';
import CertificateSection from './components/Certificate/CertificateSection';
import StatsSection from './components/statsSection/StatsSection';
import Hero from './components/hero/Hero';
import ExperienceSection from './components/experience/ExperienceSection';
import CardDeckNav from './components/common/CardDeckNav';
import SocialDeckNav from './components/common/SocialDeckNav';
import CardFlushOverlay from './components/common/CardFlushOverlay';
import { CardTransitionProvider } from './context/CardTransitionContext';

const App = () => {
  const containerRef = useRef(null);

  return (
    <CardTransitionProvider>
      <CardFlushOverlay />
      <main ref={containerRef} className="h-screen w-full overflow-y-auto snap-y snap-mandatory scroll-smooth relative">
        <CardDeckNav containerRef={containerRef} />
        <SocialDeckNav containerRef={containerRef} />
        <Hero />
        <ExperienceSection />
        <StatsSection />
        <ProjectSection />
        <CertificateSection />
        <EducationSection />
        <Contact />
      </main>
    </CardTransitionProvider>
  );
};

export default App;
