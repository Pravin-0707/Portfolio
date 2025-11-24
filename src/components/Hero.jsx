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

      <div className="container max-w-screen-2xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 px-4">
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

        {/* 3D Robot Head Animation */}
        <motion.div
          variants={floatAnimation}
          animate="animate"
          className="relative"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0, rotateY: -180 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
            style={{ perspective: '1000px' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-700 blur-3xl opacity-40 animate-pulse" />
            
            <motion.div
              className="relative w-full h-full"
              animate={{
                rotateY: [0, 10, -10, 0],
                rotateX: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative w-full h-full bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 rounded-3xl shadow-2xl shadow-purple-500/50">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 flex gap-8">
                  <motion.div
                    className="w-12 h-12 md:w-16 md:h-16 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(34, 211, 238, 0.5)',
                        '0 0 40px rgba(34, 211, 238, 0.8)',
                        '0 0 20px rgba(34, 211, 238, 0.5)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div
                    className="w-12 h-12 md:w-16 md:h-16 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(34, 211, 238, 0.5)',
                        '0 0 40px rgba(34, 211, 238, 0.8)',
                        '0 0 20px rgba(34, 211, 238, 0.5)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                <motion.div
                  className="absolute -top-6 left-1/2 -translate-x-1/2 w-2 h-8 bg-gradient-to-t from-purple-600 to-purple-400 rounded-full"
                  animate={{ scaleY: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full shadow-lg shadow-purple-400/50" />
                </motion.div>

                <motion.div
                  className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-24 md:w-32 h-3 bg-purple-900 rounded-full overflow-hidden"
                  animate={{ scaleX: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="w-full h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 opacity-50" />
                </motion.div>

                <div className="absolute top-1/2 -left-4 w-8 h-16 bg-purple-800 rounded-l-lg" />
                <div className="absolute top-1/2 -right-4 w-8 h-16 bg-purple-800 rounded-r-lg" />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
