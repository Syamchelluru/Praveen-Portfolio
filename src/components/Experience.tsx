import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const timelineItems = [
    {
      type: 'education',
      icon: GraduationCap,
      title: 'Bachelor of Technology',
      subtitle: 'Electronics and Communication Engineering',
      organization: 'Pragati Engineering College',
      period: '2022 - 2026',
      details: 'CGPA: 6.3/10.0',
      description: 'Focused on electronics, communication systems, and emerging technologies with strong emphasis on practical applications.',
      color: 'from-green-400 to-blue-500'
    },
    {
      type: 'experience',
      icon: Briefcase,
      title: 'Summer Internship',
      subtitle: 'Artificial Intelligence',
      organization: 'SkillDzire Tech Solutions',
      period: '2024',
      details: 'AI & ML Development',
      description: 'Contributed to recommendation systems development and engaged in comprehensive model training. Recognized for rapid understanding of AI frameworks and exceptional problem-solving skills.',
      achievements: [
        'Developed recommendation algorithms',
        'Participated in model training and optimization',
        'Recognized for quick AI framework adaptation',
        'Demonstrated strong analytical problem-solving'
      ],
      color: 'from-blue-400 to-purple-500'
    },
    {
      type: 'certification',
      icon: Award,
      title: 'Python Programming Certification',
      subtitle: 'Advanced Programming Skills',
      organization: 'Professional Certification',
      period: '2024',
      details: 'Certified Developer',
      description: 'Comprehensive certification covering advanced Python programming concepts, data structures, and application development.',
      color: 'from-purple-400 to-pink-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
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
            Experience & Education
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-center mb-16 max-w-2xl mx-auto"
          >
            A journey of continuous learning and professional growth in technology
          </motion.p>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-500"></div>

            <div className="space-y-12">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-start"
                >
                  {/* Timeline dot */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className={`relative z-10 flex items-center justify-center w-16 h-16 bg-gradient-to-r ${item.color} rounded-full shadow-lg`}
                  >
                    <item.icon size={24} className="text-white" />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="ml-8 flex-1 bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-blue-400 font-medium">
                          {item.subtitle}
                        </p>
                        <p className="text-gray-300 font-medium">
                          {item.organization}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 mt-2 sm:mt-0">
                        <Calendar size={16} />
                        <span className="text-sm">{item.period}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-gray-700/50 text-blue-300 rounded-full text-sm">
                        {item.details}
                      </span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {item.achievements && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 mb-3">Key Achievements:</h4>
                        <ul className="space-y-2">
                          {item.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-sm text-gray-300 flex items-start">
                              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;