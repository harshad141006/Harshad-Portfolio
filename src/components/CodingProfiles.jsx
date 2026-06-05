import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { codingProfiles } from '../data/portfolioData';
import { FaExternalLinkAlt } from 'react-icons/fa';

const CodingProfiles = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="coding-profiles" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-silver text-sm font-mono tracking-widest uppercase">Competitive coding</span>
          <h2 className="section-title gradient-text mt-2">Coding Profiles</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {codingProfiles.map((profile, i) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass-card p-6 text-center group cursor-pointer"
              whileHover={{ y: -4 }}
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${profile.color}15`, border: `1px solid ${profile.color}25` }}
              >
                <profile.icon size={24} style={{ color: profile.color }} />
              </div>
              <h3 className="text-white font-heading font-semibold text-base mb-1">{profile.name}</h3>
              <p className="text-silver/50 text-xs">{profile.description}</p>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-silver/40 group-hover:text-silver transition-colors text-xs">
                <span>Visit Profile</span>
                <FaExternalLinkAlt size={10} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
