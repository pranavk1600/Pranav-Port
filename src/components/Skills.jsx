import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench, Rocket } from 'lucide-react';
import SectionHeader from './common/SectionHeader';

const CATEGORIES = [
  {
    title: 'Frontend',
    icon: Layout,
    gradient: 'from-blue to-cyan',
    color: 'text-blue',
    bg: 'bg-blue/10',
    skills: [
      { name: 'React.js',      level: 90 },
      { name: 'JavaScript',    level: 85 },
      { name: 'HTML5 / CSS3',  level: 90 },
      { name: 'Tailwind CSS',  level: 90 },
      { name: 'Bootstrap',     level: 80 },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    gradient: 'from-purple to-pink-500',
    color: 'text-purple',
    bg: 'bg-purple/10',
    skills: [
      { name: 'Node.js',    level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs',  level: 85 },
      { name: 'JWT Auth',   level: 80 },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    gradient: 'from-emerald-500 to-teal-400',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    skills: [
      { name: 'MongoDB',    level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL',      level: 80 },
      { name: 'Prisma ORM', level: 75 },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    gradient: 'from-amber-500 to-orange-400',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    skills: [
      { name: 'Git & GitHub',    level: 85 },
      { name: 'Postman',         level: 85 },
      { name: 'VS Code',         level: 90 },
      { name: 'Vercel / Render', level: 80 },
    ],
  },
];

const LEARNING = [
  { name: 'Flutter',         desc: 'Cross-platform Mobile',    color: '#54C5F8' },
  { name: 'React Native',    desc: 'Native Mobile Apps',       color: '#61DAFB' },
  { name: 'AI Integrations', desc: 'LLMs & AI-powered Apps',   color: '#10b981' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-canvas relative overflow-hidden">
      <div className="absolute right-10 bottom-20 w-[350px] h-[350px] glow-cyan opacity-20 dark:opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Capabilities"
          title="Skills & Expertise"
          subtitle="A curated stack built through real-world projects and production internship experience."
        />

        {/* Category cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {CATEGORIES.map((cat, ci) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: ci * 0.08, ease: [0.16,1,0.3,1] }}
                className="glass-card p-6 sm:p-7"
              >
                {/* Header */}
                <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-wire">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${cat.gradient} text-white shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-content">{cat.title}</h3>
                </div>

                {/* Skill bars */}
                <div className="space-y-5">
                  {cat.skills.map((sk) => (
                    <div key={sk.name} className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-content-2">{sk.name}</span>
                        <span className="text-muted font-medium" style={{ fontFamily: 'Manrope,sans-serif' }}>{sk.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-raised overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${sk.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: [0.16,1,0.3,1], delay: 0.2 }}
                          className={`h-full rounded-full bg-gradient-to-r ${cat.gradient}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-wire">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue to-purple text-white shadow-md">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-content">Currently Learning</h3>
              <p className="text-xs text-muted mt-0.5" style={{ fontFamily: 'Manrope,sans-serif' }}>Expanding into new technology frontiers</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {LEARNING.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="p-5 rounded-xl border border-wire bg-surface hover:border-blue/25 transition-all cursor-default"
              >
                <div className="flex items-center gap-2 mb-2">
                  <motion.span
                    animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    className="w-2 h-2 rounded-full"
                    style={{ background: item.color }}
                  />
                  <h4 className="font-display font-bold text-sm text-content">{item.name}</h4>
                </div>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-widest text-blue" style={{ fontFamily: 'Manrope,sans-serif' }}>
                  In Progress →
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
