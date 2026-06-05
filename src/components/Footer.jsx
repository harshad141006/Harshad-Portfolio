import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart, FaArrowUp } from 'react-icons/fa';
import { contactInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      {/* Back to Top */}
      <motion.button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border border-silver/20 flex items-center justify-center hover:bg-silver/20 transition-all group"
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Back to top"
      >
        <FaArrowUp className="text-silver group-hover:text-white transition-colors" size={14} />
      </motion.button>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-3">
              <span className="text-white">HARSHAD</span>
              <span className="text-silver ml-1">R</span>
            </h3>
            <p className="text-silver/50 text-sm leading-relaxed">
              Full Stack Developer | AI Enthusiast | CSE Student
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-silver/50 text-sm hover:text-silver transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Connect</h4>
            <div className="flex gap-3">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
                aria-label="GitHub"
              >
                <FaGithub className="text-silver/60" size={16} />
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-silver/60" size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-silver/30 text-xs">
            © {new Date().getFullYear()} Harshad R. All rights reserved.
          </p>
          <p className="text-silver/30 text-xs flex items-center gap-1">
            Built with <FaHeart className="text-red-500/50" size={10} /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
