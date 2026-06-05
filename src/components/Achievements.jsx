import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { achievements } from '../data/portfolioData';

const AchievementCard = ({ achievement, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 text-center group"
    >
      <motion.div
        className="text-4xl mb-4"
        animate={inView ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
      >
        {achievement.icon}
      </motion.div>

      <div className="text-3xl sm:text-4xl font-bold font-heading gradient-text mb-1">
        {inView ? (
          <CountUp
            end={achievement.count}
            duration={2.5}
            separator=","
            suffix={achievement.suffix}
          />
        ) : (
          '0'
        )}
      </div>

      <div className="text-white font-medium text-sm mb-1">{achievement.label}</div>
      <div className="text-silver/50 text-xs">{achievement.description}</div>
    </motion.div>
  );
};

const Achievements = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="achievements" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-silver text-sm font-mono tracking-widest uppercase">My milestones</span>
          <h2 className="section-title gradient-text mt-2">Achievements</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {achievements.map((a, i) => (
            <AchievementCard key={a.title} achievement={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
