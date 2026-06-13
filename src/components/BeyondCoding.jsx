import { motion } from 'framer-motion';
import { moments } from '../data/portfolio';

export default function BeyondCoding() {
  return (
    <section id="beyond" className="section-wrap">
      <div className="section-heading">
        <p>Beyond Coding</p>
        <h2>Moments that shaped the builder behind the code.</h2>
      </div>
      <div className="polaroid-grid">
        {moments.map(([title, detail], index) => (
          <motion.article
            key={title}
            className="polaroid"
            style={{ '--tilt': `${index % 2 ? 3 : -3}deg` }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ rotate: 0, y: -8 }}
            viewport={{ once: true }}
          >
            <div className="polaroid-photo">
              <span>{title.split(' ').map((word) => word[0]).join('')}</span>
            </div>
            <h3>{title}</h3>
            <p>{detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
