import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Sales Performance Dashboard',
    description: 'Analyzed 1,000+ sales records using SQL to identify segment-wise performance. Built an automated Power BI dashboard reducing manual reporting by 15%. Cleaned and transformed raw data using Python (Pandas).',
    impact: '15% reporting efficiency',
    tech: ['Python', 'SQL', 'Power BI', 'Excel'],
    github: '#',
    live: '#'
  },
  {
    title: 'Classroom & Attendance Tracker',
    description: 'Built classroom dashboard using React.js to manage student data and attendance. Implemented real-time attendance tracking with database integration. Generated automated attendance percentage reports for daily/weekly tracking.',
    impact: 'Real-time tracking',
    tech: ['React.js', 'Tailwind', 'MySQL', 'REST API'],
    github: '#',
    live: '#'
  },
  {
    title: 'Data ETL Pipeline Automation',
    description: 'Automated ETL workflows processing 1,000+ records using Python scripts. Optimized SQL queries reducing data load time. Performed stress-testing on data pipelines and automated report generation.',
    impact: 'Automated workflows',
    tech: ['Python', 'Pandas', 'SQL', 'Excel'],
    github: '#',
    live: '#'
  },
  {
    title: 'E-Commerce Platform',
    description: 'Developed full-stack shopping application with Spring Boot backend and React frontend. Implemented secure JWT authentication, payment integration, and admin dashboard with optimized database queries.',
    impact: 'Full-stack solution',
    tech: ['React', 'Spring Boot', 'MySQL', 'Java'],
    github: '#',
    live: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen py-20 px-8 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Impact-Driven Projects
          </h2>
          <p className="text-white/60 text-lg">Data-driven projects with measurable business impact</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -10 }}
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 h-full transition-all group-hover:border-primary-500/50 group-hover:bg-white/10 flex flex-col">
                <div className="h-2 w-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-4" />
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{project.title}</h3>
                <div className="inline-block px-3 py-1 bg-accent-500/20 text-accent-400 rounded-full text-xs font-semibold mb-3 w-fit">
                  {project.impact}
                </div>
                <p className="text-white/70 mb-4 text-sm md:text-base flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs md:text-sm border border-primary-500/30">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    className="flex items-center gap-2 text-white/80 hover:text-primary-500 transition-colors"
                    whileHover={{ scale: 1.1, x: 5 }}
                  >
                    <FaGithub /> Code
                  </motion.a>
                  <motion.a
                    href={project.live}
                    className="flex items-center gap-2 text-white/80 hover:text-accent-500 transition-colors"
                    whileHover={{ scale: 1.1, x: 5 }}
                  >
                    <FaExternalLinkAlt /> Live
                  </motion.a>
                </div>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity -z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
