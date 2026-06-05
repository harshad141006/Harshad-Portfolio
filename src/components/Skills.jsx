import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolioData';

const SkillBar = ({ name, icon: Icon, level, color, delay }) => {
  const [barRef, barInView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <motion.div
      ref={barRef}
      initial={{ opacity: 0, x: -20 }}
      animate={barInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <Icon className="transition-colors duration-300" size={16} style={{ color }} />
          <span className="text-sm font-medium text-silver group-hover:text-white transition-colors">{name}</span>
        </div>
        <span className="text-xs font-mono text-silver/50">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{
            width: barInView ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}40, ${color}90)`,
          }}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const categories = Object.keys(skills);

  return (
    <section id="skills" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-silver/[0.02] rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-silver text-sm font-mono tracking-widest uppercase">What I know</span>
          <h2 className="section-title gradient-text mt-2">Skills & Technologies</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-silver/20 text-white border border-silver/30'
                  : 'text-silver/60 hover:text-silver border border-transparent hover:border-silver/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto"
        >
          <div className="glass-card p-6 sm:p-8 sm:col-span-2">
            <h3 className="text-lg font-heading font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-silver/10 flex items-center justify-center text-sm">
                {activeCategory === 'Frontend' && '🎨'}
                {activeCategory === 'Backend' && '⚙️'}
                {activeCategory === 'Database' && '🗄️'}
                {activeCategory === 'Cloud' && '☁️'}
                {activeCategory === 'Languages' && '💻'}
                {activeCategory === 'Core Concepts' && '🧠'}
              </span>
              {activeCategory}
            </h3>
            <div className="space-y-5">
              {skills[activeCategory].map((skill, i) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* All Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-12 glass-card p-6 sm:p-8"
        >
          <h3 className="text-sm font-mono text-silver/50 mb-4 tracking-widest uppercase">All Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {Object.values(skills).flat().map((skill) => (
              <span
                key={skill.name}
                className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 hover:scale-105 cursor-default"
                style={{
                  borderColor: `${skill.color}30`,
                  color: skill.color,
                  background: `${skill.color}08`,
                }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
