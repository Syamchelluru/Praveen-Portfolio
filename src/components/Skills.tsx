import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', color: '#3776ab' },
        { name: 'JavaScript', color: '#f7df1e' },
        { name: 'Java', color: '#ed8b00' },
      ]
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'HTML5', color: '#e34f26' },
        { name: 'CSS3', color: '#1572b6' },
        { name: 'React', color: '#61dafb' },
        { name: 'Tailwind CSS', color: '#06b6d4' },
      ]
    },
    {
      title: 'Tools & Databases',
      skills: [
        { name: 'Git', color: '#f05032' },
        { name: 'MySQL', color: '#4479a1' },
        { name: 'Jupyter Notebook', color: '#f37626' },
        { name: 'VS Code', color: '#007acc' },
      ]
    }
  ];

  const competencies = [
    'Web Technologies',
    'Data Structures',
    'Algorithm Design',
    'Problem Solving',
    'Technical Communication',
    'Project Implementation',
    'Machine Learning',
    'Computer Vision'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
          >
            Skills & Expertise
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-center mb-16 max-w-2xl mx-auto"
          >
            A comprehensive toolkit for building modern web applications and intelligent systems
          </motion.p>

          {/* Technical Skills */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-6 text-center text-blue-400">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ 
                        scale: 1.1,
                        boxShadow: `0 0 20px ${skill.color}40`
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        duration: 0.5 
                      }}
                      className="flex flex-col items-center p-4 bg-gray-700/30 rounded-lg border border-gray-600 hover:border-gray-500 transition-all duration-300 group cursor-pointer"
                    >
                      <div 
                        className="w-12 h-12 rounded-lg mb-3 flex items-center justify-center text-white font-bold text-lg transition-all duration-300"
                        style={{ 
                          backgroundColor: '#374151',
                          color: skill.color 
                        }}
                      >
                        {skill.name.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 text-center">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Core Competencies */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-semibold text-center mb-8 text-blue-400">
              Core Competencies
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {competencies.map((competency, index) => (
                <motion.span
                  key={competency}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 5px 15px rgba(59, 130, 246, 0.3)'
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-blue-300 hover:text-white transition-all duration-300 cursor-default"
                >
                  {competency}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;