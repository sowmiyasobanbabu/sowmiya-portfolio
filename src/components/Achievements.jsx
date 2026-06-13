import { motion } from 'framer-motion';
import { FiAward, FiCpu, FiShield } from 'react-icons/fi';
import { achievements } from '../data/portfolio';

const icons = [FiAward, FiCpu, FiShield];

export default function Achievements() {
  return (
    <section id="achievements" className="section-wrap">
      <div className="section-heading">
        <p>Achievements</p>
        <h2>Proof points from pressure, practice and persistence.</h2>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {achievements.map(([title, detail], index) => {
          const Icon = icons[index];
          return (
            <motion.article key={title} className="achievement-card" whileHover={{ y: -10, rotateX: 4 }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Icon />
              <h3>{title}</h3>
              <p>{detail}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
