import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const responsibilities = [
  {
    title: 'ERP Development',
    desc: 'Contributed to high-quality internal Enterprise Resource Planning systems, designing workflows and interfaces.',
  },
  {
    title: 'MERN Stack Development',
    desc: 'Built responsive web frontends with React and connected them to Node/Express backend layers.',
  },
  {
    title: 'REST API Development',
    desc: 'Created, documented, and tested structured endpoints for efficient data client/server synchronization.',
  },
  {
    title: 'Bug Fixing & Optimization',
    desc: 'Diagnosed and resolved critical frontend and backend issues, optimizing system rendering speed and logic.',
  },
  {
    title: 'Database Management',
    desc: 'Wrote optimized queries, configured collections and tables, and maintained data schema consistency.',
  },
  {
    title: 'Feature Development',
    desc: 'Owned feature cycles from UI implementation to backend routes, database integration, and deployment.',
  },
  {
    title: 'Team Collaboration',
    desc: 'Participated in code reviews, daily standups, and worked closely with senior devs to ship stable features.',
  },
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section
      id="experience"
      className="py-20 bg-slate-50 dark:bg-[#090d16] bg-grid-mesh transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
            My Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
            Work Experience
          </h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800/80 -translate-x-1/2" />

          {/* Experience Item */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative"
          >
            {/* Timeline Node */}
            <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10 w-8 h-8 rounded-full bg-slate-900 dark:bg-white border-4 border-white dark:border-[#090d16] flex items-center justify-center shadow-md">
              <Briefcase className="w-3.5 h-3.5 text-white dark:text-slate-900" />
            </div>

            {/* Content Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              {/* Left Column (Desktop) / Header Info */}
              <div className="pl-12 md:pl-0 md:text-right md:pt-4">
                <motion.div variants={itemVariants} className="space-y-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-blue/10 dark:bg-brand-blue/15 text-brand-blue dark:text-brand-cyan">
                    Internship
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
                    Software Developer Intern
                  </h3>
                  <h4 className="text-lg font-semibold text-slate-700 dark:text-slate-350">
                    Velopce Tech
                  </h4>
                  <div className="flex items-center justify-start md:justify-end text-sm text-slate-500 dark:text-slate-400 space-x-1">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>6 Months</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column / Detailed Card of Responsibilities */}
              <div className="pl-12 md:pl-0">
                <motion.div
                  variants={itemVariants}
                  className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
                >
                  {/* Decorative faint glow */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-brand-blue/5 blur-2xl" />

                  <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800/60 pb-3">
                    Key Responsibilities
                  </h4>

                  <ul className="space-y-4">
                    {responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-blue dark:text-brand-cyan shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-slate-800 dark:text-slate-200 text-sm font-semibold">
                            {resp.title}
                          </strong>
                          <span className="text-slate-650 dark:text-slate-400 text-xs mt-0.5 block leading-relaxed">
                            {resp.desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
