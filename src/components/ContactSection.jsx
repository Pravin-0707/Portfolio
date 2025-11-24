import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import { fadeIn } from '../utils/animations';
import { personalInfo, socialLinks } from '../data/portfolio';

const iconMap = {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone
};

const ContactSection = () => {

  return (
    <section id="contact" className="min-h-screen py-20 px-6 flex items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118] via-purple-900/20 to-[#0a0118]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" />

      <motion.div
        variants={fadeIn('up', 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container max-w-screen-xl mx-auto text-center relative z-10"
      >
        <motion.h2
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Let's Connect
        </motion.h2>

        <motion.p
          className="text-white/70 text-xl mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Open to full-stack development and data analytics opportunities. Let's build something amazing together.
        </motion.p>

        <motion.div
          className="flex justify-center gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {socialLinks.map((social, i) => {
            const IconComponent = iconMap[social.icon];
            return (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 flex items-center justify-center text-purple-400 text-2xl"
                whileHover={{
                  scale: 1.2,
                  backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)',
                }}
                whileTap={{ scale: 0.9 }}
              >
                <IconComponent />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          className="space-y-4 text-white/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-base md:text-lg">{personalInfo.email}</p>
          <p className="text-base md:text-lg">{personalInfo.phone}</p>
          <p className="text-sm mt-8">{personalInfo.location}</p>
        </motion.div>

        <motion.p
          className="text-white/40 text-sm mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          © 2024 {personalInfo.name}. Built with React, Tailwind CSS & Framer Motion
        </motion.p>
      </motion.div>
    </section>
  );
};

export default ContactSection;
