import React from 'react';
import { motion } from 'framer-motion';

const GlowCard = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    whileHover={{ 
      scale: 1.05, 
      boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)' 
    }}
    className={`relative group ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-purple-800/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="relative backdrop-blur-xl bg-white/5 border border-purple-500/20 rounded-2xl p-6 transition-all">
      {children}
    </div>
  </motion.div>
);

export default GlowCard;
