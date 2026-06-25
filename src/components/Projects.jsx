import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { Github } from './common/BrandIcons';
import SectionHeader from './common/SectionHeader';

import mejwaniErpImage  from '../assets/mejwani_erp.png';
import teachnowImage    from '../assets/teachnow.png';
import wristcrafterImage from '../assets/wristcrafter.png';

const PROJECTS = [
  {
    name: 'Mejwani ERP',
    image: mejwaniErpImage,
    status: 'Production',
    statusColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.io'],
    desc: 'Full-scale Restaurant ERP system with live QR ordering, Captain Panel, billing, table management, Kitchen KOT printing, subscription plans, and analytics.',
    gradient: 'from-blue to-cyan',
    github: 'https://github.com/Pranav-Kondhalkar/mejwani-erp',
    demo: 'https://mejwani-erp.vercel.app',
  },
  {
    name: 'TeachNow',
    image: teachnowImage,
    status: 'Live',
    statusColor: 'text-blue bg-blue/10 border-blue/20',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay', 'Cloudinary'],
    desc: 'E-Learning platform with authentication, course management, student & admin dashboards, Cloudinary media uploads, and Razorpay payment integration.',
    gradient: 'from-purple to-pink-500',
    github: 'https://github.com/Pranav-Kondhalkar/teachnow',
    demo: 'https://teachnow-platform.vercel.app',
  },
  {
    name: 'WristCrafter',
    image: wristcrafterImage,
    status: 'Completed',
    statusColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    desc: 'Premium E-Commerce store for luxury watches with dynamic catalog, authentication, shopping cart, and complete order management system.',
    gradient: 'from-amber-500 to-orange-400',
    github: 'https://github.com/Pranav-Kondhalkar/wristcrafter',
    demo: 'https://wristcrafter-store.vercel.app',
  },
];

/* 3D tilt card */
function TiltCard({ children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [-80, 80], [6, -6]);
  const rotateY = useTransform(sx, [-80, 80], [-6, 6]);

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top  - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute top-20 right-0 w-[500px] h-[500px] glow-purple opacity-15 dark:opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          subtitle="Production-grade applications built with modern stacks, solving real business problems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16,1,0.3,1] }}
            >
              <TiltCard>
                <div className="glass-card overflow-hidden flex flex-col h-full group">
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-video bg-raised">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      loading="lazy"
                    />
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-500`} />

                    {/* Status badge */}
                    <div className="absolute top-3 right-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${p.statusColor} backdrop-blur-md`} style={{ fontFamily: 'Manrope,sans-serif' }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {p.status}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-5">
                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {p.tech.map((t) => (
                        <span key={t} className="skill-tag py-0.5 px-2 text-[10px]">{t}</span>
                      ))}
                    </div>

                    <h3 className="font-display font-bold text-lg text-content mb-2">{p.name}</h3>
                    <p className="text-sm text-muted leading-relaxed flex-1">{p.desc}</p>

                    {/* Buttons */}
                    <div className="flex gap-3 mt-5 pt-4 border-t border-wire">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold bg-surface border border-wire text-content hover:border-blue/30 hover:text-blue transition-all"
                        style={{ fontFamily: 'Manrope,sans-serif' }}
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue to-purple text-white hover:opacity-90 transition-all shadow-sm"
                        style={{ fontFamily: 'Manrope,sans-serif' }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
