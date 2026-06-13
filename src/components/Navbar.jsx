import { FiDownload, FiMoon, FiSun } from 'react-icons/fi';
import { navItems } from '../data/portfolio';

export default function Navbar({ mode, setMode }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/15 bg-white/10 px-4 py-3 shadow-glow backdrop-blur-2xl dark:bg-slate-950/45">
        <button onClick={() => scrollTo('hero')} className="font-display text-sm font-bold tracking-[0.22em] text-slate-950 dark:text-white">
          SOWMIYA
        </button>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)} className="rounded-full px-4 py-2 text-sm text-slate-700 transition hover:bg-white/15 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href={import.meta.env.VITE_RESUME_URL || '/resume.pdf'} className="icon-button" aria-label="Download resume">
            <FiDownload />
          </a>
          <button className="icon-button" onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')} aria-label="Toggle color mode">
            {mode === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </nav>
    </header>
  );
}
