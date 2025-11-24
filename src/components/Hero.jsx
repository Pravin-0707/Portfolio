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

        {/* Developer Avatar with Hoodie */}
        <motion.div
          variants={floatAnimation}
          animate="animate"
          className="relative"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-700 blur-3xl opacity-40 animate-pulse" />
            
            {/* Avatar Container */}
            <motion.div
              className="relative w-full h-full"
              animate={{
                rotateY: [0, 5, -5, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Hoodie */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 md:w-60 h-32 md:h-40 bg-gradient-to-b from-purple-800 to-purple-900 rounded-t-[100px] shadow-2xl">
                {/* Hoodie Strings */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-4">
                  <div className="w-1 h-12 bg-purple-600 rounded-full" />
                  <div className="w-1 h-12 bg-purple-600 rounded-full" />
                </div>
              </div>

              {/* Head */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 md:w-40 h-40 md:h-48 bg-gradient-to-b from-purple-300 to-purple-400 rounded-[100px] shadow-xl">
                {/* Hair */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-36 md:w-44 h-20 bg-gradient-to-b from-purple-900 to-purple-800 rounded-t-full" />
                
                {/* Eyes */}
                <div className="absolute top-16 md:top-20 left-1/2 -translate-x-1/2 flex gap-6 md:gap-8">
                  <motion.div
                    className="w-3 h-3 md:w-4 md:h-4 bg-purple-900 rounded-full"
                    animate={{ scaleY: [1, 0.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  />
                  <motion.div
                    className="w-3 h-3 md:w-4 md:h-4 bg-purple-900 rounded-full"
                    animate={{ scaleY: [1, 0.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  />
                </div>

                {/* Smile */}
                <div className="absolute top-24 md:top-28 left-1/2 -translate-x-1/2 w-8 md:w-10 h-2 border-b-2 border-purple-900 rounded-b-full" />
              </div>

              {/* Laptop/Code Symbol */}
              <motion.div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 md:w-20 h-12 md:h-14 bg-purple-700/50 backdrop-blur-sm rounded-lg border border-purple-500/30 flex items-center justify-center"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-cyan-400 text-xs md:text-sm font-mono">&lt;/&gt;</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
