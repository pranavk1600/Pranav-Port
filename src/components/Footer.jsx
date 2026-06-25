import React from 'react';
import { Heart } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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
    <footer className="border-t border-slate-200/60 dark:border-slate-800/40 bg-slate-50 dark:bg-[#090d16] transition-colors duration-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand/Logo */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'home')}
            className="flex items-center space-x-2 text-xl font-bold tracking-tight text-slate-905 dark:text-white"
          >
            <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent font-display font-extrabold text-xl">
              PK
            </span>
            <span className="font-display text-slate-800 dark:text-slate-200">
              .Dev
            </span>
          </a>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Building modern, high-quality MERN & full-stack web solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="text-slate-600 dark:text-slate-450 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors"
          >
            About
          </a>
          <a
            href="#experience"
            onClick={(e) => handleScrollTo(e, 'experience')}
            className="text-slate-600 dark:text-slate-450 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors"
          >
            Experience
          </a>
          <a
            href="#skills"
            onClick={(e) => handleScrollTo(e, 'skills')}
            className="text-slate-600 dark:text-slate-450 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleScrollTo(e, 'projects')}
            className="text-slate-600 dark:text-slate-450 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="text-slate-600 dark:text-slate-450 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/Pranav-Kondhalkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/pranav-kondhalkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-550 flex items-center gap-1">
            <span>&copy; {currentYear} Pranav Kondhalkar. Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
            <span>in India.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
