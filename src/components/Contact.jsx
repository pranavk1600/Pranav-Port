import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate API request delay
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      // Clear success notification after 5 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-[#0c1220] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
            Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
            Get In Touch
          </h2>
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Left Column - Info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display mb-4">
              Contact Information
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Feel free to reach out to me for internship opportunities, project collaborations, or just to say hello. I will get back to you as soon as possible!
            </p>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/40 dark:border-slate-800/40">
                <div className="p-2.5 rounded-lg bg-brand-blue/10 text-brand-blue dark:text-brand-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-550 dark:text-slate-500 font-medium">Email</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    pranav.kondhalkar@outlook.com
                  </span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/40 dark:border-slate-800/40">
                <div className="p-2.5 rounded-lg bg-brand-purple/10 text-brand-purple">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-550 dark:text-slate-500 font-medium">Phone</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Available upon request
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/40 dark:border-slate-800/40">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-550 dark:text-slate-500 font-medium">Location</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Pune, Maharashtra, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-3">
                Social Profiles
              </h4>
              <div className="flex items-center space-x-3.5">
                <a
                  href="https://github.com/Pranav-Kondhalkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 transition-colors shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/pranav-kondhalkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 transition-colors shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wide text-slate-750 dark:text-slate-300">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-slate-900 dark:text-white text-sm outline-none transition-all ${
                        errors.name
                          ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                          : 'border-slate-250 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue'
                      }`}
                    />
                    {errors.name && (
                      <span className="flex items-center text-xs text-rose-500 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-slate-750 dark:text-slate-300">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-slate-900 dark:text-white text-sm outline-none transition-all ${
                        errors.email
                          ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                          : 'border-slate-250 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue'
                      }`}
                    />
                    {errors.email && (
                      <span className="flex items-center text-xs text-rose-500 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wide text-slate-750 dark:text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry / Opportunity / Collaboration"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-slate-900 dark:text-white text-sm outline-none transition-all ${
                      errors.subject
                        ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-250 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue'
                    }`}
                  />
                  {errors.subject && (
                    <span className="flex items-center text-xs text-rose-500 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wide text-slate-750 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Pranav, I would love to connect with you regarding..."
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-slate-900 dark:text-white text-sm outline-none transition-all resize-none ${
                      errors.message
                        ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-250 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue'
                    }`}
                  />
                  {errors.message && (
                    <span className="flex items-center text-xs text-rose-500 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Status indicator alerts */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs flex items-center space-x-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Message received successfully! I will reach out soon.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-75 disabled:pointer-events-none"
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center space-x-2 text-sm font-semibold">
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white dark:text-slate-950" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Sending Message...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2 text-sm font-semibold">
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
