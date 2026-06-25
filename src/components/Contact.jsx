import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'pranav.kondhalkar@outlook.com',
    iconBg: 'bg-blue-50 dark:bg-brand-blue/10 text-brand-blue',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: 'Available upon request',
    iconBg: 'bg-purple-50 dark:bg-brand-purple/10 text-brand-purple',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pune, Maharashtra, India',
    iconBg: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500',
  },
];

const inputBase =
  'w-full px-4 py-2.5 rounded-xl border bg-slate-50/80 dark:bg-slate-900/30 text-app-fg text-sm outline-none transition-all placeholder-slate-400 dark:placeholder-slate-500 theme-transition';
const inputNormal = 'border-slate-200 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30';
const inputError = 'border-rose-400 focus:ring-1 focus:ring-rose-400/30';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email.trim()) {
      e.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      e.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) e.subject = 'Subject is required';
    if (!formData.message.trim()) {
      e.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      e.message = 'Message must be at least 10 characters';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const FieldError = ({ field }) =>
    errors[field] ? (
      <span className="flex items-center text-xs text-rose-500 mt-1">
        <AlertCircle className="w-3.5 h-3.5 mr-1 shrink-0" />
        {errors[field]}
      </span>
    ) : null;

  return (
    <section id="contact" className="py-24 bg-app-bg theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">Connect</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-app-fg font-display mt-2">Get In Touch</h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Left — Info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-app-fg font-display">Contact Information</h3>
            <p className="text-sm sm:text-base text-app-muted leading-relaxed">
              Feel free to reach out for internship opportunities, project collaborations, or just to say hello. I will get back to you soon!
            </p>

            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, iconBg }, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-app-border theme-transition">
                  <div className={`p-2.5 rounded-lg ${iconBg} shrink-0 theme-transition`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-app-muted font-medium">{label}</span>
                    <span className="text-sm font-semibold text-app-fg">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-app-muted mb-3">Social Profiles</h4>
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com/Pranav-Kondhalkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-app-fg transition-colors theme-transition"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/pranav-kondhalkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-app-fg transition-colors theme-transition"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wide text-app-muted">Your Name</label>
                    <input
                      type="text" id="name" name="name"
                      value={formData.name} onChange={handleChange}
                      placeholder="John Doe"
                      className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                    />
                    <FieldError field="name" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-app-muted">Your Email</label>
                    <input
                      type="email" id="email" name="email"
                      value={formData.email} onChange={handleChange}
                      placeholder="john@example.com"
                      className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                    />
                    <FieldError field="email" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wide text-app-muted">Subject</label>
                  <input
                    type="text" id="subject" name="subject"
                    value={formData.subject} onChange={handleChange}
                    placeholder="Inquiry / Opportunity / Collaboration"
                    className={`${inputBase} ${errors.subject ? inputError : inputNormal}`}
                  />
                  <FieldError field="subject" />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wide text-app-muted">Message</label>
                  <textarea
                    id="message" name="message" rows="5"
                    value={formData.message} onChange={handleChange}
                    placeholder="Hello Pranav, I would love to connect with you regarding..."
                    className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
                  />
                  <FieldError field="message" />
                </div>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 text-xs flex items-center space-x-2 theme-transition"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Message received! I will reach out to you soon.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl bg-app-fg text-app-bg hover:opacity-90 font-semibold text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Sending...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <span>Send Message</span>
                      <Send className="w-4 h-4 ml-1.5" />
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
