import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ loading }) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div className="loader-screen" exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
          <div className="loader-mark">SS</div>
          <p>Building ideas into reality</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
