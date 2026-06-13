import { motion } from 'framer-motion';
import { FiArrowDown, FiBriefcase, FiMail, FiFileText } from 'react-icons/fi';
import SceneBackground from './SceneBackground';
import { useTypingText } from '../hooks/useTypingText';

export default function Hero({ mode }) {
  const typed = useTypingText('Building ideas into reality', 74);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28">
      <SceneBackground mode={mode} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:56px_56px] opacity-45" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 pb-20 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <p className="mb-5 inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-700 dark:text-cyan-200">
            Building Ideas Into Reality
          </p>
          <h1 className="font-display text-5xl font-black leading-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
            Hi, I'm <span className="text-gradient">Sowmiya</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-700 sm:text-xl dark:text-slate-300">
            Full Stack Developer | Problem Solver | Tech Enthusiast
          </p>
          <p className="mt-6 min-h-10 font-display text-2xl font-bold text-cyan-700 dark:text-cyan-200">
            {typed}<span className="typing-cursor">|</span>
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={import.meta.env.VITE_RESUME_URL || '/resume.pdf'} className="primary-button"><FiFileText /> Resume</a>
            <button onClick={() => go('projects')} className="secondary-button"><FiBriefcase /> Projects</button>
            <button onClick={() => go('contact')} className="secondary-button"><FiMail /> Contact</button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1 }} className="relative min-h-[420px]">
          <div className="hologram-panel">
            <div className="signal-ring ring-one" />
            <div className="signal-ring ring-two" />
            <div className="avatar-core">
              <span>SS</span>
            </div>
            <div className="scan-line" />
            <div className="data-chip left-4 top-8">React</div>
            <div className="data-chip right-2 top-24">Java</div>
            <div className="data-chip bottom-20 left-8">Spring Boot</div>
            <div className="data-chip bottom-8 right-8">AI Goals</div>
          </div>
        </motion.div>
      </div>
      <button onClick={() => go('journey')} className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-slate-900 backdrop-blur dark:text-white" aria-label="Scroll to journey">
        <FiArrowDown />
      </button>
    </section>
  );
}
