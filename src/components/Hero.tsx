import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, Phone, Code } from 'lucide-react';
import TypedText from './TypedText';

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/praveenpandiri', label: 'GitHub', color: 'hover:text-gray-300' },
    { icon: Linkedin, href: 'https://linkedin.com/in/praveen-pandiri', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Code, href: 'https://leetcode.com/u/praveenpandiri/', label: 'LeetCode', color: 'hover:text-yellow-400' },
    { icon: Mail, href: 'mailto:praveenpandiri@gmail.com', label: 'Email', color: 'hover:text-red-400' },
    { icon: Phone, href: 'tel:+919392149149', label: 'Phone', color: 'hover:text-green-400' },
  ];

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/praveenresume.pdf';
    link.download = 'Praveen_Pandiri_Resume.pdf';
    link.click();
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative mb-23 mt-14"   // ⬅️ added margin-top to push image down
      >
        {/* Profile image with initials */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="text-6xl sm:text-7xl font-bold text-white">PP</div>
        </motion.div>
      </motion.div>

      {/* Name */}
      <motion.h1
        className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
          Pandiri Praveen
        </span>
       
      </motion.h1>

      {/* Typed text */}
      <motion.div
        className="text-xl sm:text-2xl text-gray-300 mb-6 h-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <TypedText
          strings={[
            'Frontend Developer',
            'AI & Machine Learning Enthusiast',
            'Problem Solver',
            'Tech Innovator'
          ]}
        />
      </motion.div>

      {/* Bio */}
      <motion.p
        className="text-base sm:text-lg text-gray-400 mb-8 max-w-2xl px-4 leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        Passionate Frontend Developer and AI enthusiast with expertise in modern web technologies 
        and machine learning. Experienced in building responsive web applications and developing 
        intelligent systems using Python and deep learning frameworks. Committed to creating 
        innovative solutions that bridge the gap between cutting-edge technology and user experience.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <motion.button
          onClick={handleDownloadResume}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full font-semibold flex items-center gap-3 text-white shadow-lg"
        >
          <Download size={20} />
          Download Resume
        </motion.button>

        <motion.a
          href="mailto:praveenpandiri@gmail.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 border-2 border-gray-600 hover:border-blue-500 rounded-full font-semibold flex items-center gap-3 transition-all duration-300"
        >
          <Mail size={20} />
          Get In Touch
        </motion.a>
      </motion.div>

      {/* Social Links */}
      <motion.div
        className="flex justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            transition={{ delay: 1.5 + index * 0.1 }}
            className={`p-3 bg-gray-800/60 rounded-full border border-gray-700 hover:border-blue-500/50 transition-all duration-300 ${link.color}`}
            aria-label={link.label}
          >
            <link.icon size={20} />
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;
