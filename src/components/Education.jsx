import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, MapPin, Building } from 'lucide-react';
import SectionHeader from './common/SectionHeader';

const SUBJECTS = [
  'Data Structures & Algorithms',
  'Software Engineering Practices',
  'Database Management Systems',
  'Full-Stack Web Architectures',
  'Computer Networks',
  'Object Oriented Programming',
];

export default function Education() {
  return (
    <section id="education" className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] glow-purple opacity-15 dark:opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Academics"
          title="Education"
          subtitle="Building a strong foundation in computer science and software development principles."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card p-7 sm:p-10 relative overflow-hidden">
            {/* Corner glow */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-blue/10 to-purple/10 blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-7">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white shadow-lg shrink-0">
                <GraduationCap className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple/10 text-purple border border-purple/20" style={{ fontFamily: 'Manrope,sans-serif' }}>
                  Postgraduate Degree
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-content leading-tight">
                  Master of Computer Applications
                  <span className="text-muted font-semibold text-xl ml-2">(MCA)</span>
                </h3>
                <div className="flex items-start gap-2 text-sm text-content-2 font-semibold">
                  <Building className="w-4 h-4 mt-0.5 text-muted shrink-0" />
                  <span>Zeal Institute of Business Administration, Computer Application & Research (ZIBACAR)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span style={{ fontFamily: 'Manrope,sans-serif' }}>Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>

            {/* Subjects grid */}
            <div className="border-t border-wire pt-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted mb-4" style={{ fontFamily: 'Manrope,sans-serif' }}>
                Core Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SUBJECTS.map((s, i) => (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-center gap-3 text-sm text-content-2"
                  >
                    <div className="w-6 h-6 rounded-lg bg-blue/10 flex items-center justify-center shrink-0">
                      <BookOpen className="w-3.5 h-3.5 text-blue" />
                    </div>
                    <span>{s}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
