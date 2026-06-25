import React from 'react';
import { Layout, Server, Database, Wrench, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    color: 'from-brand-blue to-brand-cyan',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5', level: 90 },
      { name: 'CSS3 / SASS', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Bootstrap', level: 80 },
    ],
  },
  {
    title: 'Backend Development',
    icon: Server,
    color: 'from-brand-purple to-brand-pink',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs', level: 85 },
      { name: 'JWT Auth', level: 80 },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL', level: 80 },
      { name: 'Prisma ORM', level: 75 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Vercel / Render', level: 80 },
    ],
  },
];

const learningSkills = [
  { name: 'Flutter', desc: 'Cross-platform Mobile Development' },
  { name: 'React Native', desc: 'Native iOS & Android Apps' },
  { name: 'AI Integrations', desc: 'Connecting LLMs & API-based AI systems' },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section
      id="skills"
      className="py-20 bg-white dark:bg-[#0c1220] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
            Skills & Expertise
          </h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-card rounded-2xl p-6 sm:p-8"
              >
                {/* Header */}
                <div className="flex items-center space-x-3.5 border-b border-slate-200/60 dark:border-slate-800/60 pb-4 mb-6">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${cat.color} text-white shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white font-display text-lg">
                    {cat.title}
                  </h3>
                </div>

                {/* Skills Progress list */}
                <div className="space-y-5">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-slate-850 dark:text-slate-200">{skill.name}</span>
                        <span className="text-slate-500 dark:text-slate-400">{skill.level}%</span>
                      </div>
                      {/* Bar Wrapper */}
                      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                          className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Currently Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 max-w-4xl mx-auto glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
        >
          {/* Faint design mesh */}
          <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-brand-purple/5 blur-2xl" />
          <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-brand-cyan/5 blur-2xl" />

          {/* Heading */}
          <div className="flex items-center space-x-3.5 border-b border-slate-200/60 dark:border-slate-800/60 pb-4 mb-6">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple text-white shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white font-display text-lg">
                Currently Learning & Up-skilling
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Exploring new technological horizons to build tomorrow's software</p>
            </div>
          </div>

          {/* Learning Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {learningSkills.map((skill, lIdx) => (
              <div
                key={lIdx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 flex flex-col justify-between hover:border-brand-blue/30 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full animate-pulse" />
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                      {skill.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
                <span className="inline-block mt-4 text-[10px] font-semibold text-brand-blue dark:text-brand-cyan uppercase tracking-wider">
                  In Progress
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
