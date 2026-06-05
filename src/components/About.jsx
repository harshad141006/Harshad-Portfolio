import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education } from '../data/portfolioData';
import { FaGraduationCap, FaCalendarAlt, FaAward } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="text-silver text-sm font-mono tracking-widest uppercase">Get to know me</span>
            <h2 className="section-title gradient-text mt-2">About Me</h2>
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* About Text */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <div className="glass-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-silver/10 flex items-center justify-center">
                    <span className="text-xl">👨‍💻</span>
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-white">Who I Am</h3>
                </div>
                <p className="text-silver/80 leading-relaxed text-sm sm:text-base">
                  Passionate Computer Science Engineering student at Sri Eshwar College of Engineering 
                  with interests in Full Stack Development, AI, Cloud Computing, and Problem Solving. 
                  I enjoy building real-world solutions and continuously improving my technical skills.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                  {[
                    { label: 'Problems Solved', value: '1200+' },
                    { label: 'Projects Built', value: '5+' },
                    { label: 'Technologies', value: '15+' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-xl sm:text-2xl font-bold font-heading gradient-text">{stat.value}</div>
                      <div className="text-silver/60 text-xs mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="glass-card p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-silver/10 flex items-center justify-center">
                    <FaGraduationCap className="text-silver" size={20} />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-white">Education</h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <h4 className="text-white font-semibold text-sm sm:text-base">{education.degree}</h4>
                    <p className="text-silver/70 text-sm mt-1">{education.institution}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5 text-silver/60 text-xs">
                        <FaCalendarAlt size={10} />
                        <span>{education.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-silver/60 text-xs">
                        <FaAward size={10} />
                        <span>CGPA: {education.cgpa}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative element */}
                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-silver/50 text-xs">Currently pursuing B.E (2024-2028)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
