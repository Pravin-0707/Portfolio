import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen py-20 px-8 bg-dark-900 flex items-center relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.15),transparent_70%)]" />
      <div className="max-w-4xl mx-auto w-full relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Let's Build Something Great
          </h2>
          <p className="text-white/60 text-lg">Open to full-stack development and data analytics opportunities</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { icon: FaEnvelope, text: 'pravinraj1025@gmail.com', label: 'Email' },
              { icon: FaPhone, text: '+91 8946025210', label: 'Phone' },
              { icon: FaMapMarkerAlt, text: 'Coimbatore, India', label: 'Location' }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5 transition-all hover:border-primary-500/50 hover:bg-white/10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                  <item.icon className="text-2xl text-primary-500" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">{item.label}</p>
                  <span className="text-white text-base md:text-lg">{item.text}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.form
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-primary-500 transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-primary-500 transition-colors"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-primary-500 transition-colors resize-none"
            />
            <motion.button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/30"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>

        <motion.p
          className="text-center text-white/50 mt-16 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          © 2024 Pravin Raj S. Built with React & Tailwind CSS
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
