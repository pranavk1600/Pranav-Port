import React from 'react';
import { Trophy, Award, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const achievementsList = [
  {
    title: 'Runner-up',
    subtitle: 'Web Development Competition 2025',
    desc: 'Awarded runner-up in a state-level web development competition focusing on speed, design aesthetics, and structured code.',
    icon: Trophy,
    gradient: 'from-amber-400 to-yellow-500',
    iconBg: 'bg-amber-50 dark:bg-amber-500/10 text-amber-500',
  },
  {
    title: 'Runner-up',
    subtitle: 'Maharashtra Kesari Wrestling Level 2',
    desc: 'Achieved runner-up standing in Maharashtra Kesari Wrestling Level 2, reflecting discipline, stamina, and dedication.',
    icon: Award,
    gradient: 'from-red-500 to-orange-500',
    iconBg: 'bg-red-50 dark:bg-red-500/10 text-red-500',
  },
  {
    title: 'Completed',
    subtitle: '6-Month ERP Internship',
    desc: 'Successfully finished a comprehensive hands-on Software Developer internship at Velopce Tech, shipping production ERP software.',
    icon: FileCheck,
    gradient: 'from-brand-blue to-brand-cyan',
    iconBg: 'bg-blue-50 dark:bg-brand-blue/10 text-brand-blue dark:text-brand-cyan',
  },
];

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="achievements" className="py-24 bg-app-bg theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">Milestones</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-app-fg font-display mt-2">Achievements & Recognition</h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {achievementsList.map((ach, idx) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${ach.gradient} opacity-5 blur-2xl`} />

                <div>
                  <div className={`w-12 h-12 rounded-xl ${ach.iconBg} flex items-center justify-center mb-6 shadow-sm theme-transition`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-app-muted">{ach.title}</span>
                  <h3 className="text-lg font-bold text-app-fg font-display mt-2">{ach.subtitle}</h3>
                  <p className="text-sm text-app-muted leading-relaxed mt-2">{ach.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-app-border">
                  <span className="text-xs font-semibold text-brand-blue dark:text-brand-cyan">Verified Award</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
