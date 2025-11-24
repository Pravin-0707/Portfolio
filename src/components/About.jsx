import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaBriefcase } from 'react-icons/fa';

const About = () => {
  const certifications = [
    'AWS Cloud Practitioner',
    'Infosys – Database & SQL',
    'IBM – People & Soft Skills',
    'Java & Software Engineering',
    'Networking Certification'
  ];

  return (
    <section id="about" className="min-h-screen py-20 px-8 bg-dark-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-white/60 text-lg">Building scalable solutions with modern technologies</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                <FaBriefcase className="text-2xl text-primary-500" />
              </div>
              <h3 className="text-2xl font-bold text-white">Professional Summary</h3>
            </div>
            <p className="text-white/70 leading-relaxed">
              Junior Data Analyst skilled in Python, SQL, Excel, and Power BI with strong ability to clean, analyze, and visualize data to support decision-making. 
              Hands-on experience building full-stack applications, automating workflows, and optimizing performance. 
              Seeking to contribute analytical skills and problem-solving abilities to data-driven roles.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center">
                <FaGraduationCap className="text-2xl text-accent-500" />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-semibold text-white">B.Tech – AI & Data Science</h4>
              <p className="text-primary-400">Sri Krishna College of Engineering & Technology</p>
              <p className="text-white/60">CGPA: 7.8 | Expected 2027</p>
              <p className="text-white/50 text-sm mt-4">
                Relevant Coursework: Data Structures, DBMS, Statistical Methods
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
              <FaAward className="text-2xl text-primary-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">Certifications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/30 rounded-xl p-4 text-center"
              >
                <p className="text-white/90 text-sm font-medium">{cert}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
