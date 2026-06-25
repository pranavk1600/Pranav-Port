import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, MapPin, Zap } from 'lucide-react';
import SectionHeader from './common/SectionHeader';

const STATS = [
  { value: '6+',  label: 'Months Experience', color: 'text-blue'  },
  { value: '3+',  label: 'Key Projects',       color: 'text-purple'},
  { value: '10+', label: 'Technologies',        color: 'text-cyan'  },
];

const HIGHLIGHTS = [
  { icon: GraduationCap, title: 'MCA Student',        desc: 'Pursuing postgraduate studies in Computer Applications',  bg: 'bg-blue-500/10 dark:bg-blue-500/10',   icon_c: 'text-blue' },
  { icon: Briefcase,     title: 'ERP Intern',          desc: '6 months at Velopce Tech — production-ready ERP systems', bg: 'bg-purple-500/10 dark:bg-purple-500/10', icon_c: 'text-purple'},
  { icon: Code2,         title: 'MERN Stack',          desc: 'Specialised in React, Node, Express, MongoDB & PostgreSQL',bg: 'bg-cyan-500/10 dark:bg-cyan-500/10',    icon_c: 'text-cyan'  },
  { icon: Zap,           title: 'Fast Learner',        desc: 'Currently expanding into Flutter, React Native & AI',     bg: 'bg-amber-500/10 dark:bg-amber-500/10',  icon_c: 'text-amber-500'},
];

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.16,1,0.3,1] } },
});

export default function About() {
  return (
    <section id="about" className="py-28 bg-canvas relative overflow-hidden">
      {/* background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-purple opacity-20 dark:opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Who I Am"
          title="About Me"
          subtitle="Passionate about building scalable web applications that solve real problems and deliver exceptional user experiences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — bio + highlights */}
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p variants={fadeUp(0)} className="text-content-2 leading-relaxed text-base sm:text-lg">
              I am an MCA student and Software Developer passionate about building modern web applications using the MERN Stack. I completed a <strong className="text-content font-semibold">6-month internship at Velopce Tech</strong>, working on ERP development, REST APIs, debugging, database management, and real-world software solutions.
            </motion.p>

            <motion.p variants={fadeUp(0.05)} className="text-muted leading-relaxed">
              I enjoy solving complex problems, continuously learning new technologies, and creating production-grade applications. My focus is on writing clean, maintainable code that scales.
            </motion.p>

            <motion.div variants={fadeUp(0.1)} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc, bg, icon_c }) => (
                <div key={title} className="glass-card p-4 flex gap-3 items-start rounded-xl">
                  <div className={`p-2 rounded-lg ${bg} shrink-0`}>
                    <Icon className={`w-4 h-4 ${icon_c}`} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-content">{title}</h4>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — profile card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
            className="space-y-6"
          >
            {/* Profile card */}
            <div className="glass-card p-6 space-y-5">
              <div className="flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg shrink-0">
                  PK
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-canvas" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-content">Pranav Kondhalkar</h3>
                  <p className="text-xs text-muted" style={{ fontFamily: 'Manrope,sans-serif' }}>Software Developer · MERN Stack</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted">
                    <MapPin className="w-3 h-3" />
                    <span>Pune, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 text-sm border-t border-wire pt-4">
                {[
                  { label: 'Degree',     value: 'MCA — ZIBACAR, Pune' },
                  { label: 'Stack',      value: 'MERN + PostgreSQL + Prisma' },
                  { label: 'Internship', value: 'Velopce Tech (6 Months)' },
                  { label: 'Status',     value: '✅ Open to opportunities' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-wire last:border-b-0">
                    <span className="text-subtle" style={{ fontFamily: 'Manrope,sans-serif' }}>{label}</span>
                    <span className="font-semibold text-content-2 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {STATS.map(({ value, label, color }) => (
                <div key={label} className="glass-card p-4 text-center rounded-xl">
                  <div className={`font-display font-extrabold text-2xl ${color}`}>{value}</div>
                  <div className="text-xs text-muted mt-1" style={{ fontFamily: 'Manrope,sans-serif' }}>{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
