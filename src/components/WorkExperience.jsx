import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCode, FaDatabase, FaChartLine } from 'react-icons/fa';
import GlowCard from './GlowCard';
import { staggerContainer, fadeIn } from '../utils/animations';
import { technicalExperience } from '../data/portfolio';

const iconMap = {
  FaChartLine,
  FaCode,
  FaDatabase,
  FaBriefcase
};

const WorkExperience = () => {
  return (
    <section id="experience" className="min-h-screen py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118] via-purple-900/10 to-[#0a0118]" />
      
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container max-w-screen-2xl mx-auto relative z-10"
      >
        <motion.div
          variants={fadeIn('up', 0)}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Technical Experience
          </h2>
          <p className="text-white/60 text-lg">Full-stack development • Data analytics • Cloud technologies</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {technicalExperience.map((exp, i) => {
            const IconComponent = iconMap[exp.icon];
            return (
              <GlowCard key={i} delay={i * 0.1}>
                <div className="text-center space-y-4">
                  <motion.div
                    className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <IconComponent className="text-3xl text-white" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold text-white">{exp.title}</h3>
                  <p className="text-purple-400 font-semibold text-sm md:text-base">{exp.company}</p>
                  <p className="text-white/60 text-sm">{exp.description}</p>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default WorkExperience;
