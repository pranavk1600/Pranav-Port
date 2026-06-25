import React from 'react';
import { Trophy, ShieldAlert, Award, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const achievementsList = [
  {
    title: 'Runner-up',
    subtitle: 'Web Development Competition 2025',
    desc: 'Awarded runner-up in a state-level web development competition focusing on speed, design aesthetics, and structured code.',
    icon: Trophy,
    color: 'from-amber-400 to-yellow-500',
    bg: 'bg-amber-500/10 text-amber-500',
  },
  {
    title: 'Runner-up',
    subtitle: 'Maharashtra Kesari Wrestling Level 2',
    desc: 'Achieved runner-up standing in Maharashtra Kesari Wrestling Level 2, reflecting discipline, stamina, and dedication.',
    icon: Award,
    color: 'from-red-500 to-orange-500',
    bg: 'bg-red-500/10 text-red-500',
  },
  {
    title: 'Completed',
    subtitle: '6-Month ERP Internship',
    desc: 'Successfully finished a comprehensive hands-on Software Developer internship at Velopce Tech, shipping production ERP software.',
    icon: FileCheck,
    color: 'from-brand-blue to-brand-cyan',
    bg: 'bg-brand-blue/10 text-brand-blue dark:text-brand-cyan',
  },
];

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section
      id="achievements"
      className="py-20 bg-white dark:bg-[#0c1220] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
            Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
            Achievements & Recognition
          </h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        {/* Achievements Grid */}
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
                {/* Decorative Accent Glow */}
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${ach.color} opacity-5 blur-2xl`} />

                <div>
                  {/* Icon Block */}
                  <div className={`w-12 h-12 rounded-xl ${ach.bg} flex items-center justify-center mb-6 shadow-sm`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Text Details */}
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {ach.title}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                      {ach.subtitle}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2">
                      {ach.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/40 text-left">
                  <span className="inline-flex items-center text-xs font-semibold text-brand-blue dark:text-brand-cyan">
                    Verified Award
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
