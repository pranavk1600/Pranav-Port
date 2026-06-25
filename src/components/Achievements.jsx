import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, FileCheck } from 'lucide-react';
import SectionHeader from './common/SectionHeader';

const ACHIEVEMENTS = [
  {
    badge: '🥈 Runner-up',
    title: 'Web Dev Competition 2025',
    desc: 'State-level competition focusing on speed, design aesthetics, and structured code architecture.',
    icon: Trophy,
    gradient: 'from-amber-400 to-yellow-500',
    glow: 'rgba(251,191,36,0.15)',
    tag: 'Tech Achievement',
    tagColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
  },
  {
    badge: '🥈 Runner-up',
    title: 'Maharashtra Kesari Wrestling L2',
    desc: 'Demonstrated discipline, physical endurance, and mental resilience at a competitive state level.',
    icon: Award,
    gradient: 'from-red-500 to-orange-400',
    glow: 'rgba(239,68,68,0.12)',
    tag: 'Sports Achievement',
    tagColor: 'text-red-500 bg-red-500/10 border-red-500/20',
  },
  {
    badge: '✅ Completed',
    title: '6-Month ERP Internship',
    desc: 'Shipped production-grade ERP software at Velopce Tech across the full development lifecycle.',
    icon: FileCheck,
    gradient: 'from-blue to-cyan',
    glow: 'rgba(59,130,246,0.12)',
    tag: 'Professional',
    tagColor: 'text-blue bg-blue/10 border-blue/20',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 bg-canvas relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] glow-blue opacity-10 dark:opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Milestones"
          title="Achievements & Recognition"
          subtitle="Key milestones that reflect technical excellence, continuous learning, and disciplined commitment."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ACHIEVEMENTS.map((ach, i) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: i * 0.12, ease: [0.16,1,0.3,1] }}
                className="glass-card p-6 sm:p-7 flex flex-col relative overflow-hidden"
              >
                {/* Background glow */}
                <div
                  className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl pointer-events-none"
                  style={{ background: ach.glow }}
                />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ach.gradient} flex items-center justify-center text-white shadow-lg mb-5`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Badge */}
                <span
                  className={`inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full text-[10px] font-bold border ${ach.tagColor} mb-3`}
                  style={{ fontFamily: 'Manrope,sans-serif' }}
                >
                  {ach.tag}
                </span>

                {/* Text */}
                <p className="text-sm font-bold text-muted mb-1" style={{ fontFamily: 'Manrope,sans-serif' }}>
                  {ach.badge}
                </p>
                <h3 className="font-display font-bold text-xl text-content mb-3 leading-tight">
                  {ach.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed flex-1">{ach.desc}</p>

                <div className="mt-5 pt-4 border-t border-wire">
                  <span className="text-xs font-bold text-blue" style={{ fontFamily: 'Manrope,sans-serif' }}>
                    Verified Achievement ✓
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
