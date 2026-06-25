import React from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { Github } from './common/BrandIcons';
import { motion } from 'framer-motion';

import mejwaniErpImage from '../assets/mejwani_erp.png';
import teachnowImage from '../assets/teachnow.png';
import wristcrafterImage from '../assets/wristcrafter.png';

const projectsList = [
  {
    name: 'Mejwani ERP',
    image: mejwaniErpImage,
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.io'],
    desc: 'A full-scale Restaurant ERP system featuring live QR ordering, Captain Panel, billing operations, table management, Kitchen KOT printing, subscription plans, and analytics reports.',
    github: 'https://github.com/Pranav-Kondhalkar/mejwani-erp',
    demo: 'https://mejwani-erp.vercel.app',
  },
  {
    name: 'TeachNow',
    image: teachnowImage,
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay', 'Cloudinary'],
    desc: 'An interactive E-Learning platform featuring secure authentication, course management, student/admin dashboards, Cloudinary media uploads, and integrated Razorpay payments.',
    github: 'https://github.com/Pranav-Kondhalkar/teachnow',
    demo: 'https://teachnow-platform.vercel.app',
  },
  {
    name: 'WristCrafter',
    image: wristcrafterImage,
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    desc: 'A premium E-Commerce web application for luxury watches with dynamic catalog management, authentication, shopping cart, checkout, and order history tracking.',
    github: 'https://github.com/Pranav-Kondhalkar/wristcrafter',
    demo: 'https://wristcrafter-store.vercel.app',
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="projects" className="py-24 bg-slate-50/80 dark:bg-[#090d16] bg-grid-mesh theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-app-fg font-display mt-2">Featured Projects</h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsList.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              {/* Image */}
              <div className="relative group overflow-hidden aspect-video bg-slate-100 dark:bg-slate-900/50">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Layers className="w-8 h-8 text-white drop-shadow-md" />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/40 theme-transition"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-app-fg font-display mb-2">{project.name}</h3>
                <p className="text-sm text-app-muted leading-relaxed flex-1">{project.desc}</p>

                {/* Buttons */}
                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold bg-app-card border border-app-border hover:bg-slate-100 dark:hover:bg-slate-800/60 text-app-fg transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 mr-1.5" />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold bg-app-fg text-app-bg hover:opacity-90 transition-all shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
