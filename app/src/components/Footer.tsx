import { Linkedin, Instagram, Github, ArrowUp } from 'lucide-react';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useAnimation } from '@/context/AnimationContext';
import { useSectionMotion } from '@/hooks/useSectionMotion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const { hasBeenVisible: isInView, animateAmbient } = useSectionMotion(footerRef);
  const { scrollTo } = useAnimation();

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/gabriel-myeye-361487307/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/meulic/', label: 'Instagram' },
    { icon: Github, href: 'https://github.com/gabrielthedatawizard', label: 'GitHub' },
    { icon: WhatsAppIcon, href: 'https://wa.me/255765578690', label: 'WhatsApp' },
  ];

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    scrollTo(0);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <footer ref={footerRef} className="bg-charcoal border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-electric/5 rounded-full blur-3xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Scroll to top button */}
        <motion.button
          onClick={scrollToTop}
          className="absolute -top-6 left-1/2 -translate-x-1/2 p-3 bg-charcoal border border-white/10 rounded-full text-white/60 hover:text-white hover:border-electric/50 hover:bg-electric/10 transition-all duration-300 group"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={animateAmbient ? { y: [0, -3, 0] } : false}
            transition={animateAmbient ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : undefined}
          >
            <ArrowUp className="h-5 w-5" />
          </motion.div>
        </motion.button>

        {/* Main Footer */}
        <motion.div 
          className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold text-white mb-2">
              Gabriel <span className="text-electric">Myeye</span>
            </h3>
            <p className="text-white/60 text-sm mb-4">
              Health Information Scientist & Data Analyst
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/5 border border-white/10 rounded-lg hover:border-electric/50 hover:bg-electric/10 transition-all duration-300 group"
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="h-4 w-4 text-white/60 group-hover:text-electric transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <motion.li 
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-white/60 hover:text-electric transition-colors text-sm inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-electric group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <motion.li
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                Dodoma, Tanzania
              </motion.li>
              <motion.li
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.55 }}
              >
                <a href="mailto:gabrielthedatawizard@gmail.com" className="hover:text-electric transition-colors">
                  gabrielthedatawizard@gmail.com
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <a
                  href="https://wa.me/255765578690"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-electric transition-colors"
                  aria-label="WhatsApp +255765578690"
                >
                  WhatsApp
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.p 
            className="text-sm text-white/40"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            {currentYear} Gabriel Myeye. All rights reserved.
          </motion.p>
          <motion.p 
            className="text-sm text-white/40 flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            Designed & Built with care.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

