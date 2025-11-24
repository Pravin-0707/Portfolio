import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaPython, FaGitAlt, FaJava, FaDatabase } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiSpringboot, SiMysql, SiPowerbi, SiMicrosoft, SiAmazonaws } from 'react-icons/si';

const skills = [
  { name: 'Python', icon: FaPython, color: '#3776AB', category: 'Data' },
  { name: 'SQL', icon: FaDatabase, color: '#4479A1', category: 'Data' },
  { name: 'Power BI', icon: SiPowerbi, color: '#F2C811', category: 'Data' },
  { name: 'Excel', icon: SiMicrosoft, color: '#217346', category: 'Data' },
  { name: 'React', icon: FaReact, color: '#61DAFB', category: 'Frontend' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'Frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', category: 'Frontend' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', category: 'Backend' },
  { name: 'Java', icon: FaJava, color: '#007396', category: 'Backend' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1', category: 'Database' },
  { name: 'AWS', icon: SiAmazonaws, color: '#FF9900', category: 'Cloud' },
  { name: 'Git', icon: FaGitAlt, color: '#F05032', category: 'Tools' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 }
};

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen py-20 px-8 bg-dark-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Technical Expertise
          </h2>
          <p className="text-white/60 text-lg">Data Analysis • Full-Stack Development • Cloud Technologies</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={item}
              className="relative group"
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center transition-all group-hover:border-white/30 group-hover:bg-white/10">
                <skill.icon className="text-5xl md:text-6xl mx-auto mb-4 transition-transform group-hover:scale-110" style={{ color: skill.color }} />
                <h3 className="text-lg md:text-xl font-semibold text-white">{skill.name}</h3>
              </div>
              <div
                className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity -z-10"
                style={{ background: skill.color }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
