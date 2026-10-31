import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, PhoneCall, Copy, Check, ExternalLink, MapPin, Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { LinkedinIcon, WhatsappIcon } from './SocialIcons';
import { sendContactMessage } from '../supabaseClient';
import confetti from 'canvas-confetti';

export default function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const phoneNumber = '03282801539';
  const formattedPhone = '+92 328 2801539';
  const emailAddress = 'ghullammuhmmad2006@gmail.com';
  const linkedInUrl = 'https://www.linkedin.com/in/ghullam-muhammad-119309423';
  const whatsappUrl = 'https://wa.me/923282801539';

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await sendContactMessage(formData);
      try {
        confetti({
          particleCount: 50,
          spread: 50,
          origin: { y: 0.8 },
          colors: ['#ffffff', '#10b981', '#a3a3a3']
        });
      } catch (e) {}

      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      console.error('Contact form submission error', err);
      setErrorMessage('Failed to send message to database. Please reach out directly via email or phone.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#121212] relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-[#181818] via-[#151515] to-[#121212] border border-neutral-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Subtle luminous halo accent in background */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

          {/* Section Header */}
          <div className="relative z-10 max-w-xl mb-8 sm:mb-10">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
              <span className="text-white">//</span> 05. Direct Communications & Inquiries
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Get In Touch & Send a Message
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Have a question or opportunity regarding biological sciences, diagnostic laboratory procedures, or systems engineering? Drop a message below — saved directly to our secure Supabase database.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-mono text-neutral-400">
              <span className="inline-flex items-center gap-1.5 bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>Supabase Backend Connected</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Lahore, Pakistan</span>
              </span>
            </div>
          </div>

          {/* 2-Column Split: Direct Channels on Left, Interactive Form on Right */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            
            {/* Left 5 Cols: Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
              
              {/* 1. Email Card */}
              <div className="group p-4 xs:p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700 transition flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-neutral-400">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 group-hover:text-white transition">
                        <Mail className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider">Email Address</span>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 text-neutral-400 hover:text-white rounded-md hover:bg-neutral-800 transition"
                      title="Copy Email"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="my-2">
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-xs xs:text-sm sm:text-base font-mono font-bold text-white hover:text-neutral-300 transition block truncate"
                    >
                      {emailAddress}
                    </a>
                    <span className="block text-[10px] sm:text-[11px] font-mono text-neutral-500 mt-0.5">
                      Primary Inbox • Fast Response
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-neutral-800/80 flex items-center gap-2">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-mono transition border border-neutral-800"
                  >
                    <Send className="w-3 h-3" />
                    <span>Open Mail Client</span>
                  </a>
                </div>
              </div>

              {/* 2. Phone & WhatsApp Card */}
              <div className="group p-4 xs:p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700 transition flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-neutral-400">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 group-hover:text-white transition">
                        <Phone className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider">Direct Line & WhatsApp</span>
                    </div>
                    <button
                      onClick={handleCopyPhone}
                      className="p-1.5 text-neutral-400 hover:text-white rounded-md hover:bg-neutral-800 transition"
                      title="Copy Phone Number"
                    >
                      {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="my-2">
                    <a
                      href={`tel:${phoneNumber}`}
                      className="text-base sm:text-lg font-mono font-bold text-white hover:text-neutral-300 transition block"
                    >
                      {formattedPhone}
                    </a>
                    <span className="block text-[10px] sm:text-[11px] font-mono text-neutral-500 mt-0.5">
                      Local: {phoneNumber}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-neutral-800/80 flex items-center gap-2">
                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-mono transition border border-neutral-800"
                  >
                    <PhoneCall className="w-3 h-3 text-neutral-300" />
                    <span>Call</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-neutral-800/80 hover:bg-neutral-800 text-neutral-200 hover:text-white text-xs font-mono border border-neutral-700/80 transition"
                  >
                    <WhatsappIcon className="w-3 h-3 text-neutral-300" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* 3. LinkedIn Card */}
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 xs:p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700 transition flex flex-col justify-between shadow-lg block"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-neutral-400">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 group-hover:text-white transition">
                        <LinkedinIcon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider">LinkedIn Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition" />
                  </div>

                  <div className="my-2">
                    <span className="text-sm font-bold text-white group-hover:text-neutral-200 transition block">
                      Ghullam Muhammad
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400 block truncate mt-0.5">
                      in/ghullam-muhammad-119309423
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-mono text-neutral-300 group-hover:text-white transition">
                  <span>Open LinkedIn</span>
                  <span>→</span>
                </div>
              </a>

            </div>

            {/* Right 7 Cols: Interactive Contact Form saving to Supabase */}
            <div className="lg:col-span-7 bg-[#171717] border border-neutral-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Direct Inquiry Form</h4>
                    <p className="text-xs text-neutral-400">Stores directly in Supabase database</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Cloud Active</span>
                </div>
              </div>

              {submitSuccess ? (
                <div className="py-12 text-center flex flex-col items-center justify-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Received!</h4>
                  <p className="text-xs text-neutral-400 max-w-sm">
                    Thank you! Your inquiry has been securely stored in our Supabase backend (<code className="text-neutral-200">contact_messages</code>). Ghullam will be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Dr. Salman / Hamza"
                        className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-neutral-600 transition"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@example.com"
                        className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-neutral-600 transition"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                      Phone Number <span className="text-neutral-600">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +92 300 1234567"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-neutral-600 transition"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                      Your Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discuss collaboration, lab inquiries, ThinkPad diagnostics, or general questions..."
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl p-3.5 text-base sm:text-sm text-white placeholder-neutral-600 resize-none transition"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition shadow-md active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <Send className={`w-4 h-4 ${isSubmitting ? 'animate-spin' : ''}`} />
                    <span>{isSubmitting ? 'Saving to Supabase Database...' : 'Send Message to Supabase Backend'}</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] font-mono text-neutral-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Protected with Row-Level Security (RLS) on Supabase</span>
                  </div>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
