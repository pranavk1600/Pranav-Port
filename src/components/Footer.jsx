import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from './common/BrandIcons';

const NAV_LINKS = [
  { name: 'About',        id: 'about'        },
  { name: 'Experience',   id: 'experience'   },
  { name: 'Skills',       id: 'skills'       },
  { name: 'Projects',     id: 'projects'     },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Education',    id: 'education'    },
  { name: 'Contact',      id: 'contact'      },
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-canvas border-t border-wire overflow-hidden">
      {/* Gradient top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white font-bold text-sm shadow-md">
                PK
              </div>
              <span className="font-display font-bold text-lg text-content">Pranav Kondhalkar</span>
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-56">
              Software Developer specialising in MERN stack, ERP systems, and scalable web solutions.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { icon: Github,   label: 'GitHub',   href: 'https://github.com/pranavk1600' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranav-kondhalkar1600' },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-xl bg-surface border border-wire flex items-center justify-center text-muted hover:text-content hover:border-blue/25 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick nav */}
          <div>
            <h4 className="font-display font-bold text-sm text-content mb-4 uppercase tracking-wide">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ name, id }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="text-sm text-muted hover:text-content transition-colors" style={{ fontFamily: 'Manrope,sans-serif' }}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack highlights */}
          <div>
            <h4 className="font-display font-bold text-sm text-content mb-4 uppercase tracking-wide">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Git'].map((t) => (
                <span key={t} className="skill-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-wire pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-subtle flex items-center gap-1.5" style={{ fontFamily: 'Manrope,sans-serif' }}>
            © {year} Pranav Kondhalkar · Crafted with
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            in Pune, India
          </p>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs text-muted hover:text-content transition-colors" style={{ fontFamily: 'Manrope,sans-serif' }}
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
