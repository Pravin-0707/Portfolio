import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaCode } from 'react-icons/fa';
import GlowCard from './GlowCard';
import { staggerContainer, fadeIn } from '../utils/animations';
import { professionalSummary, education, certifications } from '../data/portfolio';

const AboutSection = () => {

  return (
    <section id="about" className="min-h-screen py-20 px-6 relative">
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
            About Me
          </h2>
          <p className="text-white/60 text-lg">Professional Background & Qualifications</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          <GlowCard delay={0.1}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 flex items-center justify-center flex-shrink-0">
                <FaCode className="text-2xl text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Professional Summary</h3>
                <div className="h-1 w-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mb-4" />
              </div>
            </div>
            <p className="text-white/70 leading-relaxed text-sm md:text-base">
              {professionalSummary}
            </p>
          </GlowCard>

          <GlowCard delay={0.2}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 flex items-center justify-center flex-shrink-0">
                <FaGraduationCap className="text-2xl text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Education</h3>
                <div className="h-1 w-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mb-4" />
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-lg md:text-xl font-semibold text-white">{education.degree}</h4>
              <p className="text-purple-400 font-medium text-sm md:text-base">{education.institution}</p>
              <div className="flex items-center gap-4 text-white/60">
                <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm">CGPA: {education.cgpa}</span>
                <span>{education.year}</span>
              </div>
              <p className="text-white/50 text-sm pt-2">
                <span className="text-purple-400 font-semibold">Relevant Coursework:</span> {education.coursework.join(', ')}
              </p>
            </div>
          </GlowCard>
        </div>

        <GlowCard delay={0.3}>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 flex items-center justify-center flex-shrink-0">
              <FaAward className="text-2xl text-white" />
            </div>
            <div>
              <h3 className="text-lg md:text-2xl font-bold text-white mb-2">Professional Certifications</h3>
              <div className="h-1 w-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-purple-500/10 to-purple-700/10 border border-purple-500/30 rounded-xl p-4 text-center"
              >
                <p className="text-white/90 text-sm font-medium">{cert}</p>
              </motion.div>
            ))}
          </div>
        </GlowCard>
      </motion.div>
    </section>
  );
};

export default AboutSection;
