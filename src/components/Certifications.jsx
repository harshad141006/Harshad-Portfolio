import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { certifications } from '../data/portfolioData';
import { FaCertificate } from 'react-icons/fa';

const Certifications = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-silver text-sm font-mono tracking-widest uppercase">Verified credentials</span>
          <h2 className="section-title gradient-text mt-2">Certifications</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-5 group flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-silver/10 flex items-center justify-center flex-shrink-0 group-hover:bg-silver/20 transition-colors">
                <span className="text-xl">{cert.icon}</span>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm group-hover:gradient-text transition-all">
                  {cert.title}
                </h3>
                <p className="text-silver/50 text-xs mt-1 flex items-center gap-1.5">
                  <FaCertificate size={10} />
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
