import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaPython, FaJava, FaDatabase, FaAws, FaGitAlt, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SiSpringboot, SiTailwindcss, SiMysql, SiPowerbi, SiJavascript, SiRedis, SiPostgresql, SiMongodb } from 'react-icons/si';
import { techStack } from '../data/portfolio';

const iconMap = {
  FaPython, FaDatabase, SiPowerbi, FaReact, SiJavascript, SiTailwindcss,
  FaJava, SiSpringboot, SiMysql, SiPostgresql, SiMongodb, SiRedis,
  FaAws, FaHtml5, FaCss3Alt, FaGitAlt
};

const OrbitSection = () => {
  const [selectedTech, setSelectedTech] = React.useState(null);

  return (
    <section className="min-h-screen py-20 px-6 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0118]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px]" />

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent"
        >
          Tech Stack
        </motion.h2>

        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mx-auto">
          {/* Central glowing logo */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/50"
            animate={{
              boxShadow: [
                '0 0 20px rgba(139, 92, 246, 0.5)',
                '0 0 60px rgba(139, 92, 246, 0.8)',
                '0 0 20px rgba(139, 92, 246, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-2xl md:text-4xl font-bold text-white">PR</span>
          </motion.div>

          {/* Orbiting icons */}
          {techStack.map((skill, i) => {
            const angle = (i / techStack.length) * 360;
            const IconComponent = iconMap[skill.icon];
            const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 130 : 180;
            const startAngle = angle + (Date.now() / 100) % 360;
            
            return (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 group"
                animate={{
                  rotate: [startAngle, startAngle + 360],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: 0,
                }}
                style={{
                  transformOrigin: '0 0',
                }}
              >
                <motion.div
                  className="relative"
                  style={{
                    transform: `translateX(${radius}px)`,
                  }}
                >
                  <motion.div
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 flex items-center justify-center relative cursor-pointer"
                    animate={{
                      rotate: [-startAngle, -startAngle - 360],
                    }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: 0,
                    }}
                    whileHover={{ 
                      scale: 1.4, 
                      backgroundColor: 'rgba(139, 92, 246, 0.3)',
                      boxShadow: `0 0 20px ${skill.color}`,
                    }}
                    onClick={() => setSelectedTech(skill.name)}
                  >
                    {IconComponent && <IconComponent className="text-xl md:text-2xl" style={{ color: skill.color }} />}
                    
                    {/* Tooltip on hover */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-600 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50"
                    >
                      {skill.name}
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Tech Display */}
        {selectedTech && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 text-center"
          >
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-700 rounded-full">
              <p className="text-white text-xl font-semibold">{selectedTech}</p>
            </div>
            <button
              onClick={() => setSelectedTech(null)}
              className="ml-4 text-white/60 hover:text-white text-sm"
            >
              Clear
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default OrbitSection;
