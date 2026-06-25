import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const responsibilities = [
  { title: 'ERP Development', desc: 'Contributed to high-quality internal Enterprise Resource Planning systems, designing workflows and interfaces.' },
  { title: 'MERN Stack Development', desc: 'Built responsive web frontends with React and connected them to Node/Express backend layers.' },
  { title: 'REST API Development', desc: 'Created, documented, and tested structured endpoints for efficient data client/server synchronization.' },
  { title: 'Bug Fixing & Optimization', desc: 'Diagnosed and resolved critical frontend and backend issues, optimizing system rendering speed and logic.' },
  { title: 'Database Management', desc: 'Wrote optimized queries, configured collections and tables, and maintained data schema consistency.' },
  { title: 'Feature Development', desc: 'Owned feature cycles from UI implementation to backend routes, database integration, and deployment.' },
  { title: 'Team Collaboration', desc: 'Participated in code reviews, daily standups, and worked closely with senior devs to ship stable features.' },
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="experience" className="py-24 bg-slate-50/80 dark:bg-[#090d16] bg-grid-mesh theme-transition">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">My Journey</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-app-fg font-display mt-2">Work Experience</h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800/80 -translate-x-1/2" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative"
          >
            {/* Node */}
            <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10 w-8 h-8 rounded-full bg-app-fg border-4 border-app-bg flex items-center justify-center shadow-md">
              <Briefcase className="w-3.5 h-3.5 text-app-bg" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              {/* Left info */}
              <div className="pl-12 md:pl-0 md:text-right md:pt-4">
                <motion.div variants={itemVariants} className="space-y-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-brand-blue/15 text-brand-blue dark:text-brand-cyan border border-blue-100 dark:border-brand-blue/20">
                    Internship
                  </span>
                  <h3 className="text-2xl font-bold text-app-fg font-display">Software Developer Intern</h3>
                  <h4 className="text-lg font-semibold text-app-muted">Velopce Tech</h4>
                  <div className="flex items-center justify-start md:justify-end text-sm text-app-muted space-x-1">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>6 Months</span>
                  </div>
                </motion.div>
              </div>

              {/* Right detail card */}
              <div className="pl-12 md:pl-0">
                <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-brand-blue/5 blur-2xl" />
                  <h4 className="text-xs font-bold text-app-muted uppercase tracking-wider border-b border-app-border pb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-4">
                    {responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-blue dark:text-brand-cyan shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-app-card-fg text-sm font-semibold">{resp.title}</strong>
                          <span className="text-app-muted text-xs mt-0.5 block leading-relaxed">{resp.desc}</span>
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
