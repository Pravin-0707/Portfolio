import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaReact, FaDatabase, FaChartLine, FaCode, FaServer } from 'react-icons/fa';
import { SiSpringboot, SiPowerbi } from 'react-icons/si';

const FloatingElements = () => {
  const leftElements = [
    { icon: FaPython, color: '#3776AB', delay: 0, y: 100 },
    { icon: FaDatabase, color: '#4479A1', delay: 1, y: 300 },
    { icon: FaChartLine, color: '#8B5CF6', delay: 2, y: 500 },
    { icon: SiPowerbi, color: '#F2C811', delay: 3, y: 700 },
  ];

  const rightElements = [
    { icon: FaReact, color: '#61DAFB', delay: 0.5, y: 150 },
    { icon: SiSpringboot, color: '#6DB33F', delay: 1.5, y: 350 },
    { icon: FaCode, color: '#A78BFA', delay: 2.5, y: 550 },
    { icon: FaServer, color: '#8B5CF6', delay: 3.5, y: 750 },
  ];

  return (
    <>
      {/* Left Side Floating Elements */}
      <div className="fixed left-2 md:left-4 lg:left-8 top-0 h-full pointer-events-none z-0">
        {leftElements.map((item, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: `${item.y}px` }}
            initial={{ x: -100, opacity: 0, rotateZ: -45 }}
            animate={{
              x: [0, 20, 0],
              opacity: [0.2, 0.5, 0.2],
              rotateZ: [-45, 0, -45],
              rotateY: [0, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: item.delay,
              ease: 'easeInOut',
            }}
          >
            <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-2xl bg-white/5 backdrop-blur-xl border border-purple-500/20 flex items-center justify-center shadow-lg"
              style={{ boxShadow: `0 0 30px ${item.color}40` }}
            >
              <item.icon className="text-2xl md:text-3xl" style={{ color: item.color }} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Right Side Floating Elements */}
      <div className="fixed right-2 md:right-4 lg:right-8 top-0 h-full pointer-events-none z-0">
        {rightElements.map((item, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: `${item.y}px` }}
            initial={{ x: 100, opacity: 0, rotateZ: 45 }}
            animate={{
              x: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
              rotateZ: [45, 0, 45],
              rotateY: [0, -360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: item.delay,
              ease: 'easeInOut',
            }}
          >
            <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-2xl bg-white/5 backdrop-blur-xl border border-purple-500/20 flex items-center justify-center shadow-lg"
              style={{ boxShadow: `0 0 30px ${item.color}40` }}
            >
              <item.icon className="text-2xl md:text-3xl" style={{ color: item.color }} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Code Snippets */}
      <motion.div
        className="fixed left-4 md:left-12 bottom-32 pointer-events-none z-0 hidden md:block"
        animate={{
          y: [0, -30, 0],
          rotateZ: [-5, 5, -5],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="bg-purple-900/20 backdrop-blur-xl border border-purple-500/30 rounded-lg p-2 md:p-3 text-xs font-mono text-purple-300">
          <div>SELECT * FROM data</div>
          <div className="text-cyan-400">WHERE value &gt; 0;</div>
        </div>
      </motion.div>

      <motion.div
        className="fixed right-4 md:right-12 bottom-48 pointer-events-none z-0 hidden md:block"
        animate={{
          y: [0, 30, 0],
          rotateZ: [5, -5, 5],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="bg-purple-900/20 backdrop-blur-xl border border-purple-500/30 rounded-lg p-2 md:p-3 text-xs font-mono text-purple-300">
          <div className="text-cyan-400">const</div>
          <div>analyze = (data) =&gt;</div>
          <div className="text-purple-400">  data.map()</div>
        </div>
      </motion.div>

      {/* Background Particles */}
      <motion.div
        className="fixed left-1/4 top-1/4 w-2 h-2 bg-purple-500 rounded-full pointer-events-none z-0"
        animate={{
          scale: [1, 2, 1],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="fixed right-1/4 top-1/3 w-3 h-3 bg-cyan-400 rounded-full pointer-events-none z-0"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="fixed left-1/3 bottom-1/4 w-2 h-2 bg-purple-400 rounded-full pointer-events-none z-0"
        animate={{
          scale: [1, 2.5, 1],
          opacity: [0.2, 0.7, 0.2],
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />
      <motion.div
        className="fixed right-1/3 bottom-1/3 w-3 h-3 bg-cyan-500 rounded-full pointer-events-none z-0"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 5.5, repeat: Infinity, delay: 1.5 }}
      />
    </>
  );
};

export default FloatingElements;
