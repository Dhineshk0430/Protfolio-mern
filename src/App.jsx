import { useEffect, useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollShowcase from './components/ScrollShowcase';
import AboutSkills from './components/AboutSkills';
import DailyTasksDashboard from './components/DailyTasksDashboard';
import ProjectsSection from './components/ProjectsSection';
import ResumeContact from './components/ResumeContact';
import Footer from './components/Footer';

const SECTION_IDS = ['home', 'about', 'skills', 'daily-tasks', 'projects', 'resume', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <div className="min-h-screen bg-[#171717] text-[#F8F7FA]">
      <ScrollProgress />
      <Navbar activeSection={activeSection} />
      <main className="overflow-x-clip">
        <Hero />
        <ScrollShowcase />
        <AboutSkills />
        <DailyTasksDashboard />
        <ProjectsSection />
        <ResumeContact />
      </main>
      <Footer />
    </div>
  );
}
