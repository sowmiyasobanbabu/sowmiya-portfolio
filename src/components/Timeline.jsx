import { motion } from 'framer-motion';
import { journey } from '../data/portfolio';

export default function Timeline() {
  return (
    <section id="journey" className="section-wrap">
      <div className="section-heading">
        <p>My Journey</p>
        <h2>A timeline story of becoming a builder.</h2>
      </div>
      <div className="relative mx-auto mt-14 max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-300 via-rose-300 to-lime-200 md:left-1/2" />
        {journey.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.55 }}
            className={`timeline-item ${index % 2 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'}`}
          >
            <span className="timeline-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-200">{item.year}</p>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
