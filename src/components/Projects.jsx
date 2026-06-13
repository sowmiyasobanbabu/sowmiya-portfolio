import { motion } from 'framer-motion';
import { FiGithub, FiZap } from 'react-icons/fi';
import { projects } from '../data/portfolio';

function TrafficVisual() {
  return (
    <div className="city-stage">
      <div className="road horizontal" />
      <div className="road vertical" />
      <div className="signal signal-a"><span /><span /><span /></div>
      <div className="signal signal-b"><span /><span /><span /></div>
      <div className="car car-one" />
      <div className="car car-two" />
      <div className="car car-three" />
      <div className="density-wave" />
    </div>
  );
}

function GestureVisual() {
  return (
    <div className="gesture-stage">
      <div className="pulse-card">Capture</div>
      <div className="hand-map">
        {Array.from({ length: 16 }).map((_, index) => <span key={index} style={{ '--i': index }} />)}
      </div>
      <div className="pulse-card">Translate</div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-wrap">
      <div className="section-heading">
        <p>Projects</p>
        <h2>Immersive builds, shown as systems in motion.</h2>
      </div>
      <div className="mt-12 space-y-10">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 0.7 }}
              className={`project-experience ${index % 2 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={index % 2 ? 'lg:col-start-2' : ''}>
                <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-200"><FiZap /> {project.kicker}</p>
                <h3>{project.title}</h3>
                <p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-300">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.stack.map((tech) => <span className="tech-badge" key={tech}>{tech}</span>)}
                </div>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {project.metrics.map((metric) => <div className="metric-pill" key={metric}>{metric}</div>)}
                </div>
                <a href={project.github} className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:shadow-glow dark:bg-white dark:text-slate-950">
                  <FiGithub /> GitHub
                </a>
              </div>
              <div className="visual-shell">
                <Icon className="absolute right-6 top-6 text-3xl text-cyan-300" />
                {project.id === 'traffic' ? <TrafficVisual /> : <GestureVisual />}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
