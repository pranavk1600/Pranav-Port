import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { name: 'Home',         id: 'home' },
  { name: 'About',        id: 'about' },
  { name: 'Experience',   id: 'experience' },
  { name: 'Skills',       id: 'skills' },
  { name: 'Projects',     id: 'projects' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Education',    id: 'education' },
  { name: 'Contact',      id: 'contact' },
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
};

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive]     = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Thin top accent bar */}
      <div className="fixed top-0 left-0 right-0 h-px z-50 bg-gradient-to-r from-blue/0 via-blue to-purple/0" />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-3 glass-nav shadow-sm' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo('home'); }}
            className="flex items-center gap-2.5 group"
            whileHover={{ scale: 1.03 }}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white font-bold text-sm shadow-md">
              PK
            </div>
            <span className="font-display font-bold text-lg text-content hidden sm:block">
              Pranav<span className="gradient-text-static">.</span>
            </span>
          </motion.a>

          {/* Desktop Nav — floating pill */}
          <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-2xl bg-glass border border-wire backdrop-blur-xl shadow-sm">
            {NAV_ITEMS.map(({ name, id }) => {
              const isActive = active === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-blue dark:text-blue'
                      : 'text-muted hover:text-content'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-blue/8 dark:bg-blue/12"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-content bg-glass border border-wire backdrop-blur-md transition-colors"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.18 }}
                >
                  {theme === 'dark'
                    ? <Sun className="w-4 h-4 text-amber-400" />
                    : <Moon className="w-4 h-4 text-slate-600" />
                  }
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-content bg-glass border border-wire backdrop-blur-md"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 mx-4 rounded-2xl bg-glass border border-wire backdrop-blur-2xl overflow-hidden shadow-lg"
            >
              <div className="p-3 grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map(({ name, id }) => (
                  <button
                    key={id}
                    onClick={() => { scrollTo(id); setOpen(false); }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-colors ${
                      active === id
                        ? 'bg-blue/10 text-blue'
                        : 'text-muted hover:bg-surface hover:text-content'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
