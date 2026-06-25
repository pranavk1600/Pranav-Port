import React from 'react';
import { GraduationCap, BookOpen, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const focusAreas = [
  'Data Structures & Algorithms',
  'Software Engineering Practices',
  'Database Management Systems',
  'Full-Stack Web Architectures',
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-50/80 dark:bg-[#090d16] bg-grid-mesh theme-transition">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">Academics</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-app-fg font-display mt-2">Education</h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mx-auto glass-card rounded-2xl p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brand-blue/5 blur-2xl" />

          <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white mb-6 md:mb-0 shrink-0 shadow-md">
              <GraduationCap className="w-8 h-8" />
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 dark:bg-brand-purple/10 text-brand-purple border border-purple-100 dark:border-brand-purple/20 theme-transition">
                  Postgraduate Degree
                </span>
                <h3 className="text-2xl font-bold text-app-fg font-display mt-2">
                  Master of Computer Applications (MCA)
                </h3>
                <h4 className="text-base font-semibold text-app-muted mt-1">
                  Zeal Institute of Business Administration, Computer Application & Research (ZIBACAR)
                </h4>
                <div className="flex items-center text-sm text-app-muted mt-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>Pune, Maharashtra, India</span>
                </div>
              </div>

              <div className="border-t border-app-border pt-4 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-app-muted">Focus Areas & Modules</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {focusAreas.map((area, i) => (
                    <div key={i} className="flex items-center space-x-2.5 text-sm text-app-card-fg">
                      <BookOpen className="w-4 h-4 text-brand-blue dark:text-brand-cyan shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
