import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/portfolioData';
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-silver text-sm font-mono tracking-widest uppercase">Where I've worked</span>
          <h2 className="section-title gradient-text mt-2">Experience</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card p-6 sm:p-8 relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-silver/[0.03] rounded-full blur-[60px]" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-silver/20 to-silver/5 flex items-center justify-center border border-silver/10">
                <FaBriefcase className="text-silver" size={22} />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-white">{experience.role}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-silver font-medium text-sm">{experience.company}</span>
                  <span className="w-1 h-1 rounded-full bg-silver/30" />
                  <span className="text-silver/50 text-sm font-mono">{experience.period}</span>
                </div>
              </div>
            </div>

            <p className="text-silver/70 text-sm leading-relaxed mb-6">{experience.description}</p>

            {/* Responsibilities */}
            <div className="space-y-3 mb-6">
              {experience.responsibilities.map((resp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <FaCheckCircle className="text-silver/40 group-hover:text-silver transition-colors mt-0.5 flex-shrink-0" size={14} />
                  <span className="text-silver/70 text-sm group-hover:text-silver/90 transition-colors">{resp}</span>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="pt-4 border-t border-white/5">
              <span className="text-xs text-silver/40 font-mono tracking-widest uppercase">Tech Stack</span>
              <div className="flex flex-wrap gap-2 mt-3">
                {experience.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.03] text-silver/70 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
