import React from 'react';
import { User, Briefcase, GraduationCap, Code2, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="about" className="py-24 bg-app-bg theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left — Biography */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="space-y-2">
              <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
                Who I Am
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-app-fg font-display">
                About Me
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-base sm:text-lg text-app-muted leading-relaxed">
              I am an MCA student and Software Developer passionate about building modern web applications using the MERN Stack. I completed a 6-month internship at Velopce Tech, where I worked on ERP development, REST APIs, debugging, database management, and real-world software solutions.
            </motion.p>

            <motion.p variants={itemVariants} className="text-base sm:text-lg text-app-muted leading-relaxed">
              I enjoy solving complex problems, learning new technologies, and creating scalable applications that deliver exceptional user experiences.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-app-card border border-app-border theme-transition">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-brand-blue/10 text-brand-blue dark:text-brand-cyan shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-app-fg text-sm">MCA Student</h4>
                  <p className="text-xs text-app-muted mt-0.5">Pursuing higher computer applications studies</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-app-card border border-app-border theme-transition">
                <div className="p-2 rounded-lg bg-purple-50 dark:bg-brand-purple/10 text-brand-purple shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-app-fg text-sm">Internship Graduate</h4>
                  <p className="text-xs text-app-muted mt-0.5">6 months of real-world ERP development</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Stats Card */}
          <motion.div variants={itemVariants} className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-purple opacity-20 dark:opacity-30 blur-lg" />
            <div className="relative glass-card rounded-2xl p-6 sm:p-8 space-y-6 bg-app-card">
              <div className="flex items-center space-x-4 border-b border-app-border pb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-xl shadow-md shrink-0">
                  PK
                </div>
                <div>
                  <h3 className="font-bold text-app-fg font-display text-lg">Pranav Kondhalkar</h3>
                  <p className="text-xs text-app-muted">Full-Stack / MERN Developer</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  { icon: MapPin, label: 'Location', value: 'Pune, MH, India', color: 'text-brand-blue' },
                  { icon: GraduationCap, label: 'Degree', value: 'MCA', color: 'text-brand-purple' },
                  { icon: Code2, label: 'Stack Preference', value: 'MERN / PostgreSQL', color: 'text-brand-pink' },
                  { icon: Briefcase, label: 'Internship', value: 'Velopce Tech (6 Mo)', color: 'text-emerald-500' },
                ].map(({ icon: Icon, label, value, color }, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-app-border last:border-b-0">
                    <span className="text-app-muted flex items-center">
                      <Icon className={`w-4 h-4 mr-2 ${color}`} />
                      {label}
                    </span>
                    <span className="font-semibold text-app-card-fg">{value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-app-border theme-transition">
                  <h4 className="text-2xl font-extrabold text-brand-blue dark:text-brand-cyan font-display">6+</h4>
                  <p className="text-xs text-app-muted mt-1">Months Intern Exp</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-app-border theme-transition">
                  <h4 className="text-2xl font-extrabold text-brand-purple font-display">3+</h4>
                  <p className="text-xs text-app-muted mt-1">Key Projects</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
