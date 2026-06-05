import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { contactInfo } from '../data/portfolioData';
import { FaPhone, FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate form submission
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  const contactItems = [
    { icon: FaPhone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
    { icon: FaEnvelope, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Tamil Nadu, India', href: null },
  ];

  const socialLinks = [
    { icon: FaGithub, url: contactInfo.github, label: 'GitHub' },
    { icon: FaLinkedin, url: contactInfo.linkedin, label: 'LinkedIn' },
  ];

  return (
    <section id="contact" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-silver/[0.02] rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-silver text-sm font-mono tracking-widest uppercase">Let's connect</span>
          <h2 className="section-title gradient-text mt-2">Get In Touch</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-silver to-transparent mx-auto mt-4" />
          <p className="section-subtitle mt-4">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                {item.href ? (
                  <a href={item.href} className="glass-card p-4 flex items-center gap-4 group block">
                    <div className="w-10 h-10 rounded-xl bg-silver/10 flex items-center justify-center group-hover:bg-silver/20 transition-colors">
                      <item.icon className="text-silver" size={16} />
                    </div>
                    <div>
                      <div className="text-silver/50 text-xs">{item.label}</div>
                      <div className="text-white text-sm font-medium group-hover:text-silver transition-colors">{item.value}</div>
                    </div>
                  </a>
                ) : (
                  <div className="glass-card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-silver/10 flex items-center justify-center">
                      <item.icon className="text-silver" size={16} />
                    </div>
                    <div>
                      <div className="text-silver/50 text-xs">{item.label}</div>
                      <div className="text-white text-sm font-medium">{item.value}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="pt-4"
            >
              <span className="text-silver/40 text-xs font-mono tracking-widest uppercase">Follow Me</span>
              <div className="flex gap-3 mt-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-silver/20 transition-all group"
                    aria-label={social.label}
                  >
                    <social.icon className="text-silver/60 group-hover:text-white transition-colors" size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-silver/50 text-xs font-medium block mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-white text-sm placeholder-silver/30 focus:outline-none focus:border-silver/30 focus:bg-white/[0.05] transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="text-silver/50 text-xs font-medium block mb-2">Your Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-white text-sm placeholder-silver/30 focus:outline-none focus:border-silver/30 focus:bg-white/[0.05] transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-silver/50 text-xs font-medium block mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-white text-sm placeholder-silver/30 focus:outline-none focus:border-silver/30 focus:bg-white/[0.05] transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={sending}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                whileTap={{ scale: 0.98 }}
              >
                {sending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-matte/30 border-t-matte rounded-full animate-spin" />
                    Sending...
                  </>
                ) : sent ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    <FaPaperPlane size={12} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
