import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { fadeIn } from '../utils/animations';
import { projects } from '../data/portfolio';

const FeaturedProjects = () => {
  return (
    <section id="projects" className="min-h-screen py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118] via-purple-900/10 to-[#0a0118]" />
      
      <div className="container max-w-screen-2xl mx-auto relative z-10">
        <motion.div
          variants={fadeIn('up', 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-white/60 text-lg">Data-driven solutions with measurable impact</p>
        </motion.div>

        <div className="space-y-16 md:space-y-32">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className={`grid md:grid-cols-2 gap-6 md:gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Text Content */}
              <motion.div
                className={`space-y-6 ${i % 2 === 1 ? 'md:order-2' : ''}`}
                whileHover={{ x: i % 2 === 1 ? 10 : -10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                {project.impact && (
                  <div className="inline-block px-3 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-full text-sm font-semibold">
                    {project.impact}
                  </div>
                )}
                <p className="text-white/70 leading-relaxed text-sm md:text-base">{project.description}</p>
                
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, j) => (
                    <span
                      key={j}
                      className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    className="flex items-center gap-2 text-white/80 hover:text-purple-400 transition-colors"
                    whileHover={{ scale: 1.1, x: 5 }}
                  >
                    <FaGithub className="text-xl" /> Code
                  </motion.a>
                  <motion.a
                    href={project.live}
                    className="flex items-center gap-2 text-white/80 hover:text-purple-400 transition-colors"
                    whileHover={{ scale: 1.1, x: 5 }}
                  >
                    <FaExternalLinkAlt className="text-xl" /> Live Demo
                  </motion.a>
                </div>
              </motion.div>

              {/* Glowing Mockup Image */}
              <motion.div
                className={`relative group ${i % 2 === 1 ? 'md:order-1' : ''}`}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ duration: 0.4 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/40 to-purple-800/40 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 shadow-2xl shadow-purple-500/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
