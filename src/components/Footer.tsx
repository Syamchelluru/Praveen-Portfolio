import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Code, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/praveenpandiri', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/praveen-pandiri', label: 'LinkedIn' },
    { icon: Code, href: 'https://leetcode.com/u/praveenpandiri/', label: 'LeetCode' },
    { icon: Mail, href: 'mailto:praveenpandiri@gmail.com', label: 'Email' },
    { icon: Phone, href: 'tel:+919392149149', label: 'Phone' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gray-900/95 backdrop-blur-sm border-t border-gray-800/50">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-purple-900/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">PP</span>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Pandiri Praveen
                </h3>
                <p className="text-gray-400 text-sm">Frontend Developer & AI Enthusiast</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              Building innovative web applications and intelligent systems that bridge cutting-edge 
              technology with exceptional user experiences.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.2, 
                    y: -3,
                    boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="p-2 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-all duration-300 text-gray-400 hover:text-white"
                  aria-label={link.label}
                >
                  <link.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-blue-400 transition-all duration-200 text-left"
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <motion.a
                href="mailto:praveenpandiri@gmail.com"
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-all duration-200"
              >
                <Mail size={16} />
                <span className="text-sm">praveenpandiri@gmail.com</span>
              </motion.a>
              <motion.a
                href="tel:+919392149149"
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-all duration-200"
              >
                <Phone size={16} />
                <span className="text-sm">+91 93921 49149</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-gray-800/50 flex flex-col sm:flex-row justify-between items-center"
        >
          <div className="flex items-center space-x-2 text-gray-400 text-sm mb-4 sm:mb-0">
            <span>© {currentYear} Pandiri Praveen. Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart size={16} className="text-red-400 fill-current" />
            </motion.div>
            <span>using React & Tailwind CSS</span>
          </div>

          {/* Back to top button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ 
              scale: 1.1, 
              y: -2,
              boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
            }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-all duration-300 text-gray-400 hover:text-white"
          >
            <ArrowUp size={16} />
            <span className="text-sm">Back to Top</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Animated background elements */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-50"></div>
    </footer>
  );
};

export default Footer;