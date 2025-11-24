import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn, floatAnimation } from '../utils/animations';
import { personalInfo, roles, professionalSummary } from '../data/portfolio';

const Hero = () => {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    let currentText = '';
    let charIndex = 0;
    const currentRole = roles[roleIndex];

    const typeInterval = setInterval(() => {
      if (charIndex < currentRole.length) {
        currentText += currentRole[charIndex];
        setText(currentText);
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      {/* Neon glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-[#0a0118] to-purple-900/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
        <motion.div
          variants={fadeIn('right', 0.2)}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          <motion.h1
            className="text-4xl md:text-7xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </motion.h1>

          <motion.div
            className="text-xl md:text-3xl text-white/90 h-10 md:h-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-purple-400">{text}</span>
            <span className="animate-pulse">|</span>
          </motion.div>

          <motion.p
            className="text-white/70 text-base md:text-lg max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {professionalSummary}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 md:gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <motion.a
              href="#contact"
              className="px-6 md:px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-full font-semibold shadow-lg shadow-purple-500/50 text-center"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
            <motion.a
              href="#projects"
              className="px-6 md:px-8 py-3 border-2 border-purple-500 text-purple-400 rounded-full font-semibold text-center"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(139, 92, 246, 0.1)' }}
              whileTap={{ scale: 0.95 }}
            >
              View Work
            </motion.a>
          </motion.div>
        </motion.div>

        {/* 3D Avatar with floating animation */}
        <motion.div
          variants={floatAnimation}
          animate="animate"
          className="relative"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-700 rounded-full blur-2xl opacity-50 animate-pulse" />
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-purple-600 to-purple-800 p-1">
              <div className="w-full h-full rounded-full bg-[#0a0118] flex items-center justify-center overflow-hidden">
                <img src={personalInfo.profileImage} alt={personalInfo.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
