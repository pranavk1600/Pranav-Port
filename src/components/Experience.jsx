import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import SectionHeader from './common/SectionHeader';

const RESPONSIBILITIES = [
  { title: 'ERP Development',       desc: 'Built internal Enterprise Resource Planning modules with complex business logic and workflow automation.' },
  { title: 'MERN Stack Development', desc: 'Developed React frontends connected to Node.js/Express backends with clean REST architecture.' },
  { title: 'REST API Design',        desc: 'Designed, documented, and tested RESTful endpoints ensuring efficient client-server data sync.' },
  { title: 'Bug Fixing & Optimization', desc: 'Identified and resolved critical issues, improving system performance and user experience.' },
  { title: 'Database Management',   desc: 'Wrote optimized SQL/NoSQL queries, managed schema migrations, and maintained data integrity.' },
  { title: 'Feature Development',   desc: 'Owned full feature cycles from UI design through backend integration and production deployment.' },
  { title: 'Team Collaboration',    desc: 'Participated in code reviews, sprint planning, and daily standups in an agile environment.' },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] glow-blue opacity-15 dark:opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="My Journey"
          title="Work Experience"
          subtitle="Real-world software development experience gained through a 6-month production internship."
        />

        {/* Timeline wrapper */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue/40 via-purple/30 to-transparent -translate-x-1/2" />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16"
          >
            {/* Node */}
            <div className="absolute left-6 md:left-1/2 top-8 -translate-x-1/2 z-10">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue to-purple flex items-center justify-center shadow-lg ring-4 ring-surface">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Left: Company info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16,1,0.3,1] }}
              className="pl-16 md:pl-0 md:text-right md:pt-6 space-y-3"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue/10 text-blue border border-blue/15" style={{ fontFamily: 'Manrope,sans-serif' }}>
                Internship
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-content">Software Developer Intern</h3>

              <div className="flex items-center justify-start md:justify-end gap-2">
                <Building2 className="w-4 h-4 text-muted" />
                <span className="font-semibold text-content-2">Velopce Tech</span>
              </div>

              <div className="flex items-center justify-start md:justify-end gap-2 text-sm text-muted">
                <Calendar className="w-4 h-4" />
                <span style={{ fontFamily: 'Manrope,sans-serif' }}>6 Months · Full-time</span>
              </div>

              <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold" style={{ fontFamily: 'Manrope,sans-serif' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Completed
              </div>
            </motion.div>

            {/* Right: Responsibilities card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16,1,0.3,1] }}
              className="pl-16 md:pl-0"
            >
              <div className="glass-card p-6 sm:p-7 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted border-b border-wire pb-3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                  Key Responsibilities
                </h4>
                <ul className="space-y-4">
                  {RESPONSIBILITIES.map((r, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-blue shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-sm font-semibold text-content">{r.title}</strong>
                        <span className="text-xs text-muted leading-relaxed">{r.desc}</span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
