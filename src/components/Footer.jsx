import React from 'react';
import { Heart } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-app-border bg-app-bg theme-transition py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Brand */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'home')}
            className="flex items-center space-x-2"
          >
            <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent font-display font-extrabold text-xl">
              PK
            </span>
            <span className="font-display font-semibold text-app-fg">.Dev</span>
          </a>
          <p className="text-xs text-app-muted text-center md:text-left max-w-48">
            Building modern, high-quality MERN & full-stack web solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
          {navLinks.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleScrollTo(e, id)}
              className="text-app-muted hover:text-app-fg transition-colors duration-200"
            >
              {name}
            </a>
          ))}
        </div>

        {/* Socials + Copyright */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <div className="flex items-center space-x-3">
            <a
              href="https://github.com/Pranav-Kondhalkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-app-muted hover:text-app-fg transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/pranav-kondhalkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-app-muted hover:text-app-fg transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-app-muted flex items-center gap-1">
            <span>© {currentYear} Pranav Kondhalkar. Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
            <span>in India.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
