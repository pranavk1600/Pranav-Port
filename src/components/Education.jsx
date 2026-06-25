import React from 'react';
import { GraduationCap, Award, BookOpen, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 bg-slate-50 dark:bg-[#090d16] bg-grid-mesh transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
            Academics
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
            Education
          </h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        {/* Education Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mx-auto glass-card rounded-2xl p-6 sm:p-10 relative overflow-hidden"
        >
          {/* Decorative Corner Mesh */}
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brand-blue/5 blur-2xl" />

          {/* Academic Block */}
          <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
            {/* Left Icon Badge */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white mb-6 md:mb-0 shrink-0 shadow-md">
              <GraduationCap className="w-8 h-8" />
            </div>

            {/* Right Information Block */}
            <div className="flex-1 space-y-4">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-purple/10 text-brand-purple">
                  Postgraduate Degree
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display mt-2">
                  Master of Computer Applications (MCA)
                </h3>
                <h4 className="text-lg font-semibold text-slate-700 dark:text-slate-350 mt-1">
                  Zeal Institute of Business Administration, Computer Application & Research (ZIBACAR)
                </h4>
                <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-2">
                  <MapPin className="w-4 h-4 mr-1 text-slate-400" />
                  <span>Pune, Maharashtra, India</span>
                </div>
              </div>

              <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-4 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Focus Areas & Modules
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2.5 text-slate-650 dark:text-slate-350 text-sm">
                    <BookOpen className="w-4 h-4 text-brand-blue dark:text-brand-cyan shrink-0" />
                    <span>Data Structures & Algorithms</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-slate-650 dark:text-slate-350 text-sm">
                    <BookOpen className="w-4 h-4 text-brand-blue dark:text-brand-cyan shrink-0" />
                    <span>Software Engineering Practices</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-slate-650 dark:text-slate-350 text-sm">
                    <BookOpen className="w-4 h-4 text-brand-blue dark:text-brand-cyan shrink-0" />
                    <span>Database Management Systems</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-slate-650 dark:text-slate-350 text-sm">
                    <BookOpen className="w-4 h-4 text-brand-blue dark:text-brand-cyan shrink-0" />
                    <span>Full-Stack Web Architectures</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
