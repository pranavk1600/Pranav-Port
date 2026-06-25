import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Download, ChevronDown, Sparkles } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';
import useTypingAnimation from '../hooks/useTypingAnimation';

const TYPING_TEXTS = [
  'MERN Stack Developer',
  'React.js Specialist',
  'Full-Stack Engineer',
  'ERP Solutions Builder',
  'API Architect',
];

const TECH_BADGES = [
  { label: 'React',      color: '#61DAFB', bg: 'rgba(97,218,251,0.08)'  },
  { label: 'Node.js',    color: '#68A063', bg: 'rgba(104,160,99,0.08)'  },
  { label: 'MongoDB',    color: '#47A248', bg: 'rgba(71,162,72,0.08)'   },
  { label: 'PostgreSQL', color: '#336791', bg: 'rgba(51,103,145,0.08)'  },
  { label: 'Express',    color: '#94a3b8', bg: 'rgba(148,163,184,0.08)' },
  { label: 'Prisma',     color: '#5a67d8', bg: 'rgba(90,103,216,0.08)' },
  { label: 'Tailwind',   color: '#38BDF8', bg: 'rgba(56,189,248,0.08)' },
  { label: 'Git',        color: '#F05032', bg: 'rgba(240,80,50,0.08)'   },
];

const FLOAT_DELAYS = [0, 0.8, 1.6, 2.4, 3.2, 0.4, 1.2, 2.0];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const { display } = useTypingAnimation(TYPING_TEXTS);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-canvas overflow-hidden"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 bg-grid z-0" />

      {/* Dark-mode radial gradient centre glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] glow-blue opacity-60 dark:opacity-100" />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] glow-purple opacity-40 dark:opacity-70" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] glow-cyan opacity-30 dark:opacity-60" />
      </div>

      {/* Floating tech badges — scattered around viewport */}
      {TECH_BADGES.map((badge, i) => {
        const positions = [
          { top: '18%', left: '7%' },   { top: '72%', left: '5%' },
          { top: '30%', right: '6%' },  { top: '65%', right: '7%' },
          { top: '10%', right: '20%' }, { top: '80%', right: '20%' },
          { top: '15%', left: '22%' },  { top: '78%', left: '22%' },
        ];
        return (
          <motion.div
            key={badge.label}
            className="absolute hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold select-none"
            style={{
              ...positions[i],
              background: badge.bg,
              border: `1px solid ${badge.color}25`,
              color: badge.color,
              backdropFilter: 'blur(8px)',
              fontFamily: 'Manrope, sans-serif',
            }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{
              opacity: [0.6, 0.9, 0.6],
              y: [0, -8, 0],
              scale: 1,
            }}
            transition={{
              opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: FLOAT_DELAYS[i] },
              y:       { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: FLOAT_DELAYS[i] },
              scale:   { duration: 0.5, delay: 0.3 + FLOAT_DELAYS[i] * 0.1 },
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: badge.color }} />
            {badge.label}
          </motion.div>
        );
      })}

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-7">

          {/* Availability badge */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glass border border-wire backdrop-blur-md text-xs font-semibold text-muted">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-content/80" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Available for Opportunities
              </span>
              <Sparkles className="w-3.5 h-3.5 text-blue" />
            </div>
          </motion.div>

          {/* Hero heading */}
          <motion.div variants={fadeUp} className="space-y-3">
            <h1
              className="font-display font-extrabold tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.75rem, 8vw, 5.5rem)' }}
            >
              <span className="text-content">Hi, I'm </span>
              <span className="gradient-text">Pranav Kondhalkar</span>
            </h1>
          </motion.div>

          {/* Typing animation row */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 h-10">
            <span className="text-lg sm:text-xl font-semibold text-muted" style={{ fontFamily: 'Manrope, sans-serif' }}>
              I'm a
            </span>
            <span
              className="text-lg sm:text-xl font-bold text-content border-r-2 border-blue pr-1"
              style={{ minWidth: '260px', textAlign: 'left', fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {display}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="max-w-2xl mx-auto text-base sm:text-lg text-muted leading-relaxed"
          >
            Building scalable and modern web applications with clean code and great user experiences.
            Passionate about solving real-world problems through technology.
          </motion.p>

          {/* Location */}
          <motion.p variants={fadeUp} className="text-sm text-subtle flex items-center justify-center gap-1.5" style={{ fontFamily: 'Manrope, sans-serif' }}>
            <span>📍</span>
            <span>Pune, Maharashtra, India</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => scrollTo('projects')}
              className="btn-primary w-full sm:w-auto"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="btn-secondary w-full sm:w-auto"
            >
              Get In Touch
            </button>

            <a
              href="/Pranav_Kondhalkar_Resume.pdf"
              download="Pranav_Kondhalkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 pt-1">
            {[
              { icon: Github,   label: 'GitHub',   href: 'https://github.com/pranavk1600' },
              { icon: Linkedin, label: 'LinkedIn',  href: 'https://www.linkedin.com/in/pranav-kondhalkar1600' },
            ].map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-glass border border-wire text-muted hover:text-content hover:border-blue/30 backdrop-blur-md transition-colors shadow-sm"
              >
                <Icon className="w-4.5 h-4.5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 cursor-pointer"
        onClick={() => scrollTo('about')}
      >
        <span className="text-[10px] uppercase tracking-[0.18em] text-subtle font-bold" style={{ fontFamily: 'Manrope, sans-serif' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-subtle" />
        </motion.div>
      </motion.div>
    </section>
  );
}
