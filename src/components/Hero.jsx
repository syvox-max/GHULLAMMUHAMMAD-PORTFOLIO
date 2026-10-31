import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, ExternalLink, Dna, Star, MapPin } from 'lucide-react';
import { LinkedinIcon, WhatsappIcon } from './SocialIcons';

export default function Hero({ avatarSrc = '/avatar.jpg', onOpenReviewModal }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#121212]">
      {/* Background ambient lighting - delicate subtle radial glow behind the center */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.02] rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-white/[0.01] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Stage - Exactly matching reference composition */}
        <div className="relative min-h-[580px] sm:min-h-[640px] md:min-h-[700px] flex items-center justify-center">

          {/* Top Left Bio Header (Inspired by reference layout top-left) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="absolute top-0 left-0 hidden md:block z-20 pointer-events-auto"
          >
            <div className="flex items-center gap-2 text-white font-mono text-lg font-bold">
              <span className="text-neutral-500">//</span> GM
            </div>
            <div className="mt-2 text-xs font-mono space-y-0.5">
              <p className="text-neutral-400">Name. Ghullam Muhammad</p>
              <p className="text-neutral-500">Degree. Biological Science (UVAS)</p>
              <div className="flex items-center gap-1.5 pt-1 text-neutral-300 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Active Systems & Medical Lab Intern</span>
              </div>
            </div>
          </motion.div>

          {/* Top Right Direct Email Contact (Matching reference top-right) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="absolute top-0 right-0 hidden md:flex items-center gap-2 z-20"
          >
            <a
              href="mailto:ghullammuhmmad2006@gmail.com"
              className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-mono transition shadow-sm"
              title="Send email to Ghullam"
            >
              <Mail className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
              <span>ghullammuhmmad2006@gmail.com</span>
            </a>
          </motion.div>

          {/* ========================================================================= */}
          {/* CENTERPIECE: White Circular Halo Backdrop with Ghullam Muhammad's Avatar  */}
          {/* ========================================================================= */}
          <div className="relative flex items-center justify-center">
            
            {/* The Crisp White Circular Halo Backdrop (Matches Reference Layout perfectly) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[460px] md:h-[460px] lg:w-[500px] lg:h-[500px] rounded-full bg-white halo-disc flex items-center justify-center select-none"
            >
              {/* Outer soft ambient luminous border glow */}
              <div className="absolute inset-0 rounded-full border border-white/40 shadow-halo pointer-events-none" />

              {/* Avatar Image Frame (Clean, crisp, no upload/change photo overlay) */}
              <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden shadow-2xl flex items-center justify-center">
                <img
                  src={avatarSrc}
                  alt="Ghullam Muhammad - Biological Science & Systems Specialist"
                  className="w-full h-full object-cover object-center filter contrast-105 select-none"
                />

                {/* Subtle dark radial ring around avatar border to seat it inside the halo */}
                <div className="absolute inset-0 rounded-full ring-1 ring-black/10 pointer-events-none" />
              </div>

              {/* Verified Badge pill pinned to bottom edge of halo */}
              <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 bg-[#121212] border border-neutral-800 px-4 py-1.5 rounded-full shadow-xl flex items-center gap-2 whitespace-nowrap">
                <Dna className="w-3.5 h-3.5 text-neutral-300" />
                <span className="text-xs font-mono font-medium text-neutral-300">
                  UVAS Lahore <span className="text-neutral-500">•</span> Bio-Science & Hardware
                </span>
              </div>
            </motion.div>
          </div>

          {/* ========================================================================= */}
          {/* LEFT-SIDE PROFILE OVERLAY INFO (Exact layout matching the reference)      */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute bottom-0 left-0 z-20 text-left max-w-xs sm:max-w-sm pointer-events-auto"
          >
            <div className="space-y-2.5 sm:space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex items-baseline gap-2">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Countries:</span>
                <span className="text-white font-semibold tracking-wide text-xs sm:text-sm">PAKISTAN</span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Age:</span>
                <span className="text-white font-semibold tracking-wide text-xs sm:text-sm">20 YEARS OLD</span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Gender:</span>
                <span className="text-white font-semibold tracking-wide text-xs sm:text-sm">MALE</span>
              </div>

              <div className="flex items-start gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase whitespace-nowrap">Major / Degree:</span>
                <span className="text-white font-semibold tracking-tight text-xs sm:text-sm leading-snug">
                  BIOLOGICAL SCIENCE <span className="text-neutral-400 font-normal">(UVAS Lahore)</span>
                </span>
              </div>

              <div className="flex items-baseline gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase whitespace-nowrap">Email:</span>
                <a
                  href="mailto:ghullammuhmmad2006@gmail.com"
                  className="text-white hover:text-neutral-300 font-semibold text-xs sm:text-sm font-mono transition truncate"
                >
                  ghullammuhmmad2006@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Contact:</span>
                <a
                  href="tel:03282801539"
                  className="text-white hover:text-neutral-300 font-semibold tracking-wide text-xs sm:text-sm font-mono transition"
                >
                  03282801539
                </a>
                <a
                  href="https://wa.me/923282801539"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded text-[10px] font-mono transition"
                  title="Chat on WhatsApp"
                >
                  <WhatsappIcon className="w-3 h-3 text-neutral-400 group-hover:text-white" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">LinkedIn:</span>
                <a
                  href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-neutral-300 hover:text-white font-medium text-xs transition"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
                  <span>Ghullam Muhammad</span>
                  <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-neutral-300 transition" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* RIGHT-SIDE INTERACTIVE CTAs (Matching "Personal introduction ->" layout) */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute bottom-0 right-0 z-20 flex flex-col items-end gap-3 pointer-events-auto"
          >
            {/* Primary Navigation CTA */}
            <button
              onClick={() => scrollToSection('qualifications')}
              className="group flex items-center gap-3 text-right hover:opacity-90 transition"
            >
              <span className="text-xs sm:text-sm font-medium tracking-wide text-neutral-300 group-hover:text-white transition">
                Explore Qualifications
              </span>
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </button>

            {/* Direct Connect Quick Action (Dark Charcoal Monochrome Theme) */}
            <div className="flex items-center gap-2">
              <a
                href="mailto:ghullammuhmmad2006@gmail.com"
                className="group flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
                title="Send Email"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
                <span>Email</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
                <span>LinkedIn</span>
              </a>

              <a
                href="tel:03282801539"
                className="group flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
                title="Call 03282801539"
              >
                <Phone className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
                <span>03282801539</span>
              </a>
            </div>

            {/* Secondary CTA: Leave a Review */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollToSection('skills')}
                className="text-xs font-mono text-neutral-400 hover:text-neutral-200 transition px-3 py-1.5 rounded-lg hover:bg-neutral-900 border border-transparent hover:border-neutral-800"
              >
                // Tech Stack
              </button>
              <button
                onClick={onOpenReviewModal}
                className="flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
              >
                <Star className="w-3.5 h-3.5 text-neutral-400 group-hover:text-amber-400 transition" />
                <span>Leave a Review</span>
              </button>
            </div>
          </motion.div>

        </div>

        {/* Mobile Info Strip */}
        <div className="mt-8 pt-6 border-t border-neutral-800/60 grid grid-cols-2 gap-3 sm:hidden text-xs font-mono">
          <div className="bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-800/80">
            <span className="text-neutral-500 block text-[10px] uppercase">Contact</span>
            <a href="tel:03282801539" className="text-white font-medium">03282801539</a>
          </div>
          <div className="bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-800/80">
            <span className="text-neutral-500 block text-[10px] uppercase">Institution</span>
            <span className="text-white font-medium">UVAS Lahore</span>
          </div>
        </div>

      </div>
    </section>
  );
}
