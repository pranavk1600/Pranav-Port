import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center max-w-2xl mx-auto mb-16 space-y-3"
    >
      {label && (
        <div className="section-label justify-center">
          <span className="w-4 h-px bg-blue inline-block" />
          {label}
          <span className="w-4 h-px bg-blue inline-block" />
        </div>
      )}
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-content tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-base leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
