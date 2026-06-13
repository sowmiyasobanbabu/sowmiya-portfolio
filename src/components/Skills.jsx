import { motion } from 'framer-motion';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section-wrap overflow-hidden">
      <div className="section-heading">
        <p>Skills</p>
        <h2>A practical stack orbiting product thinking.</h2>
      </div>
      <div className="orbit-wrap">
        <div className="orbit-core">
          <span>Full Stack</span>
          <small>Builder</small>
        </div>
        {skills.map(([label, Icon], index) => (
          <motion.div
            key={label}
            className="orbit-skill"
            style={{ '--angle': `${(360 / skills.length) * index}deg`, '--delay': `${index * -1.4}s` }}
            whileHover={{ scale: 1.16 }}
          >
            <Icon />
            <span>{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
