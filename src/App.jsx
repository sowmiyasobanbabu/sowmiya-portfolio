import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import BeyondCoding from './components/BeyondCoding';
import Contact from './components/Contact';
import Loader from './components/Loader';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [mode, setMode] = useState(() => localStorage.getItem('mode') || 'dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
    localStorage.setItem('mode', mode);
  }, [mode]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1450);
    gsap.utils.toArray('.section-wrap').forEach((section) => {
      gsap.fromTo(section, { opacity: 0.72 }, {
        opacity: 1,
        scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 20%', scrub: true }
      });
    });
    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors duration-500 dark:bg-void dark:text-white">
      <Loader loading={loading} />
      <Navbar mode={mode} setMode={setMode} />
      <main>
        <Hero mode={mode} />
        <Timeline />
        <Projects />
        <Skills />
        <Achievements />
        <BeyondCoding />
        <Contact />
      </main>
    </div>
  );
}
