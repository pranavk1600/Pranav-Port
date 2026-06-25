import React from 'react';
import { ArrowRight, ChevronDown, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-app-bg bg-grid-mesh overflow-hidden pt-20 theme-transition"
    >
      {/* Premium background mesh orbs */}
      <div className="absolute top-1/6 left-1/12 w-80 h-80 rounded-full bg-brand-blue/8 dark:bg-brand-blue/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/5 right-1/12 w-[450px] h-[450px] rounded-full bg-brand-purple/6 dark:bg-brand-purple/8 blur-3xl animate-float" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-cyan/4 dark:bg-brand-cyan/6 blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Status Badge */}
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-app-card border border-app-border text-xs sm:text-sm font-medium text-brand-blue dark:text-brand-cyan shadow-sm"
          >
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-app-fg/80 dark:text-brand-cyan">Available for Opportunities</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7.5xl font-extrabold tracking-tight font-display text-app-fg leading-[1.1]"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-brand-pink bg-clip-text text-transparent">
              Pranav Kondhalkar
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-app-fg/90 max-w-3xl mx-auto font-display tracking-tight"
          >
            Software Developer | MERN Stack Developer
          </motion.h2>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-app-muted max-w-2xl mx-auto leading-relaxed"
          >
            Building scalable and modern web applications with clean code and great user experiences.
          </motion.p>

          {/* Location */}
          <motion.p
            variants={itemVariants}
            className="text-sm font-medium text-app-muted/90 flex items-center justify-center gap-1.5"
          >
            <span>📍</span> Pune, Maharashtra, India
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-app-fg text-app-bg hover:opacity-90 font-medium transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-app-card border border-app-border hover:bg-slate-100/50 dark:hover:bg-slate-800/40 text-app-fg font-medium transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <span>Get in Touch</span>
              <MessageSquare className="w-4 h-4 ml-2" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bouncing Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer"
        onClick={(e) => handleScrollTo(e, 'about')}
      >
        <span className="text-[10px] uppercase tracking-widest text-app-muted/80 mb-1.5 font-bold">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-4 h-4 text-app-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
