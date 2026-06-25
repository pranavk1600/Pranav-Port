import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';
import SectionHeader from './common/SectionHeader';

const CONTACT_ITEMS = [
  { icon: Mail,   label: 'Email',    value: 'pranav.kondhalkar@outlook.com', iconBg: 'bg-blue/10 text-blue' },
  { icon: Phone,  label: 'Phone',    value: 'Available upon request',         iconBg: 'bg-purple/10 text-purple' },
  { icon: MapPin, label: 'Location', value: 'Pune, Maharashtra, India',        iconBg: 'bg-emerald-500/10 text-emerald-500' },
];

const SOCIALS = [
  { icon: Github,   label: 'GitHub',   href: 'https://github.com/pranavk1600' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranav-kondhalkar1600' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name = 'Name is required';
    if (!form.email.trim())   e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10)  e.message = 'At least 10 characters';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const inputClass = (field) =>
    `premium-input ${errors[field] ? 'error' : ''}`;

  return (
    <section id="contact" className="py-28 bg-canvas relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-[400px] h-[400px] glow-cyan opacity-15 dark:opacity-20 pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[300px] h-[300px] glow-purple opacity-10 dark:opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Connect"
          title="Get In Touch"
          subtitle="Open to internship opportunities, project collaborations, and meaningful conversations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-2">
              <h3 className="font-display font-bold text-2xl text-content">Let's build something amazing together.</h3>
              <p className="text-muted text-sm leading-relaxed">
                Whether you have a project in mind, an opportunity to share, or just want to say hello — my inbox is always open.
              </p>
            </div>

            <div className="space-y-3">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, iconBg }) => (
                <div key={label} className="glass-card flex items-center gap-4 p-4 rounded-xl">
                  <div className={`p-2.5 rounded-xl ${iconBg} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wide text-muted" style={{ fontFamily: 'Manrope,sans-serif' }}>{label}</span>
                    <span className="text-sm font-semibold text-content">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3" style={{ fontFamily: 'Manrope,sans-serif' }}>Social Profiles</p>
              <div className="flex gap-3">
                {SOCIALS.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-xl flex items-center justify-center bg-glass border border-wire text-muted hover:text-content hover:border-blue/30 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-8">
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wide text-muted" style={{ fontFamily: 'Manrope,sans-serif' }}>Name</label>
                    <input type="text" id="name" name="name" value={form.name} onChange={onChange} placeholder="John Doe" className={inputClass('name')} />
                    {errors.name && <p className="flex items-center gap-1 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5 shrink-0" />{errors.name}</p>}
                  </div>
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-muted" style={{ fontFamily: 'Manrope,sans-serif' }}>Email</label>
                    <input type="email" id="email" name="email" value={form.email} onChange={onChange} placeholder="john@example.com" className={inputClass('email')} />
                    {errors.email && <p className="flex items-center gap-1 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5 shrink-0" />{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wide text-muted" style={{ fontFamily: 'Manrope,sans-serif' }}>Subject</label>
                  <input type="text" id="subject" name="subject" value={form.subject} onChange={onChange} placeholder="Opportunity / Collaboration / Inquiry" className={inputClass('subject')} />
                  {errors.subject && <p className="flex items-center gap-1 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5 shrink-0" />{errors.subject}</p>}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wide text-muted" style={{ fontFamily: 'Manrope,sans-serif' }}>Message</label>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={onChange} placeholder="Hello Pranav, I'd love to connect about..." className={`${inputClass('message')} resize-none`} />
                  {errors.message && <p className="flex items-center gap-1 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5 shrink-0" />{errors.message}</p>}
                </div>

                {/* Success alert */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span className="font-semibold">Message sent! I'll get back to you soon.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
                  {status === 'sending' ? (
                    <>
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>Send Message <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
