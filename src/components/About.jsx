import React from 'react';
import { User, Briefcase, GraduationCap, Code2, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-[#0c1220] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column - Biography */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="space-y-2">
              <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
                Who I Am
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display">
                About Me
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-350 leading-relaxed"
            >
              I am an MCA student and Software Developer passionate about building modern web applications using the MERN Stack. I completed a 6-month internship at Velopce Tech, where I worked on ERP development, REST APIs, debugging, database management, and real-world software solutions.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-350 leading-relaxed"
            >
              I enjoy solving complex problems, learning new technologies, and creating scalable applications that deliver exceptional user experiences.
            </motion.p>

            {/* Core Pillars */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
            >
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/40">
                <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue dark:text-brand-cyan">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-850 dark:text-slate-200">MCA Student</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Pursuing higher computer applications studies</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/40">
                <div className="p-2 rounded-lg bg-brand-purple/10 text-brand-purple">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-850 dark:text-slate-200">Internship Graduate</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">6 months of real-world ERP development</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Visual Graphic/Stats Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative"
          >
            {/* Background design elements */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-purple opacity-30 blur-lg" />
            
            {/* The main glass card */}
            <div className="relative glass-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center space-x-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-xl shadow-md">
                  PK
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white font-display text-lg">Pranav Kondhalkar</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Full-Stack / MERN Developer</p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/40">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center"><MapPin className="w-4 h-4 mr-2 text-brand-blue" /> Location</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">Pune, MH, India</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/40">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center"><GraduationCap className="w-4 h-4 mr-2 text-brand-purple" /> Degree</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">MCA</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/40">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center"><Code2 className="w-4 h-4 mr-2 text-brand-pink" /> Stack Preference</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">MERN / PostgreSQL</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center"><Briefcase className="w-4 h-4 mr-2 text-emerald-500" /> Internship</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">Velopce Tech (6 Mo)</span>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg bg-slate-55 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-850">
                  <h4 className="text-2xl font-extrabold text-brand-blue dark:text-brand-cyan font-display">6+</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Months Intern Exp</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-55 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-850">
                  <h4 className="text-2xl font-extrabold text-brand-purple font-display">3+</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Key Projects</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
