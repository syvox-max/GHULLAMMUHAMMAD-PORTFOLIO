import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, ExternalLink, Dna, Star, MapPin, Sparkles } from 'lucide-react';
import { LinkedinIcon, WhatsappIcon } from './SocialIcons';

export default function Hero({ avatarSrc = '/avatar.jpg', onOpenReviewModal }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-20 sm:pt-24 pb-14 sm:pb-16 overflow-hidden bg-[#121212]">
      {/* Background ambient lighting - delicate subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] lg:w-[700px] h-[340px] sm:h-[500px] lg:h-[700px] bg-white/[0.02] rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] bg-white/[0.01] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-white/[0.01] rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* MOBILE & TABLET LAYOUT (< lg screens): Fully Responsive, No Clashing Text */}
        {/* ========================================================================= */}
        <div className="flex flex-col items-center gap-6 sm:gap-8 lg:hidden">
          
          {/* Mobile Top Header Banner */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full text-center flex flex-col items-center gap-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/90 border border-neutral-800 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Active Systems & Medical Lab Intern</span>
            </div>
            
            <h1 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
              <span className="text-neutral-500 font-mono">//</span>
              <span>Ghullam Muhammad</span>
            </h1>
            
            <p className="text-xs sm:text-sm font-mono text-neutral-400">
              Biological Science • UVAS Lahore
            </p>
          </motion.div>

          {/* Mobile Centerpiece Halo Disc with Avatar */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-2 sm:my-4 flex items-center justify-center"
          >
            <div className="relative w-[230px] h-[230px] xs:w-[270px] xs:h-[270px] sm:w-[340px] sm:h-[340px] rounded-full bg-white halo-disc flex items-center justify-center select-none shadow-halo-sm xs:shadow-halo">
              <div className="absolute inset-0 rounded-full border border-white/40 pointer-events-none" />

              <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden shadow-2xl flex items-center justify-center">
                <img
                  src={avatarSrc}
                  alt="Ghullam Muhammad - Biological Science & Systems Specialist"
                  className="w-full h-full object-cover object-center filter contrast-105 select-none"
                />
                <div className="absolute inset-0 rounded-full ring-1 ring-black/10 pointer-events-none" />
              </div>

              {/* Verified Badge pill */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#121212] border border-neutral-800 px-3 xs:px-4 py-1 rounded-full shadow-xl flex items-center gap-1.5 whitespace-nowrap max-w-[95%]">
                <Dna className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                <span className="text-[10px] xs:text-xs font-mono font-medium text-neutral-300 truncate">
                  UVAS Lahore • Bio-Science & Hardware
                </span>
              </div>
            </div>
          </motion.div>

          {/* Mobile Profile Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-md bg-[#161616] border border-neutral-800 rounded-2xl p-4 xs:p-5 shadow-xl font-mono text-xs sm:text-sm space-y-2.5"
          >
            <div className="grid grid-cols-2 gap-2 pb-2.5 border-b border-neutral-800/80">
              <div>
                <span className="text-neutral-500 text-[10px] uppercase block tracking-wider">Country</span>
                <span className="text-white font-semibold">PAKISTAN</span>
              </div>
              <div>
                <span className="text-neutral-500 text-[10px] uppercase block tracking-wider">Age & Gender</span>
                <span className="text-white font-semibold">20 YRS • MALE</span>
              </div>
            </div>

            <div className="pt-1">
              <span className="text-neutral-500 text-[10px] uppercase block tracking-wider">Degree / Major</span>
              <span className="text-white font-semibold leading-snug">
                BIOLOGICAL SCIENCE <span className="text-neutral-400 font-normal">(UVAS Lahore)</span>
              </span>
            </div>

            <div className="pt-2 border-t border-neutral-800/80 flex flex-col gap-1.5">
              <span className="text-neutral-500 text-[10px] uppercase block tracking-wider">Direct Channels</span>
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:ghullammuhmmad2006@gmail.com"
                  className="flex items-center gap-2 text-neutral-200 hover:text-white bg-neutral-900 border border-neutral-800 p-2 rounded-lg text-xs break-all transition"
                >
                  <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  <span className="truncate">ghullammuhmmad2006@gmail.com</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="tel:03282801539"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white text-xs transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    <span>03282801539</span>
                  </a>
                  <a
                    href="https://wa.me/923282801539"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white text-xs transition"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5 text-neutral-400" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white text-xs transition"
                >
                  <span className="flex items-center gap-1.5">
                    <LinkedinIcon className="w-3.5 h-3.5 text-neutral-400" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ExternalLink className="w-3 h-3 text-neutral-500" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Mobile Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-md flex flex-col gap-3"
          >
            {/* Primary Action Button */}
            <button
              onClick={() => scrollToSection('qualifications')}
              className="w-full flex items-center justify-center gap-3 py-3 px-5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 active:scale-[0.99] transition shadow-lg"
            >
              <span>Explore Qualifications</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Quick Pills */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => scrollToSection('skills')}
                className="py-2.5 px-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-mono text-center transition"
              >
                // Tech Stack
              </button>
              <button
                onClick={onOpenReviewModal}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-mono text-center transition"
              >
                <Star className="w-3.5 h-3.5 text-amber-400" />
                <span>Leave a Review</span>
              </button>
            </div>
          </motion.div>

        </div>

        {/* ========================================================================= */}
        {/* DESKTOP STAGE (lg+ screens): Matches original composition with absolute overlays */}
        {/* ========================================================================= */}
        <div className="relative min-h-[640px] xl:min-h-[700px] hidden lg:flex items-center justify-center">

          {/* Top Left Bio Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="absolute top-0 left-0 z-20 pointer-events-auto"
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

          {/* Top Right Direct Email Contact */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="absolute top-0 right-0 flex items-center gap-2 z-20"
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

          {/* CENTERPIECE: White Circular Halo Backdrop with Ghullam Muhammad's Avatar */}
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[440px] h-[440px] xl:w-[500px] xl:h-[500px] rounded-full bg-white halo-disc flex items-center justify-center select-none"
            >
              <div className="absolute inset-0 rounded-full border border-white/40 shadow-halo pointer-events-none" />

              <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden shadow-2xl flex items-center justify-center">
                <img
                  src={avatarSrc}
                  alt="Ghullam Muhammad - Biological Science & Systems Specialist"
                  className="w-full h-full object-cover object-center filter contrast-105 select-none"
                />
                <div className="absolute inset-0 rounded-full ring-1 ring-black/10 pointer-events-none" />
              </div>

              {/* Verified Badge pill */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#121212] border border-neutral-800 px-4 py-1.5 rounded-full shadow-xl flex items-center gap-2 whitespace-nowrap">
                <Dna className="w-3.5 h-3.5 text-neutral-300" />
                <span className="text-xs font-mono font-medium text-neutral-300">
                  UVAS Lahore <span className="text-neutral-500">•</span> Bio-Science & Hardware
                </span>
              </div>
            </motion.div>
          </div>

          {/* LEFT-SIDE PROFILE OVERLAY INFO */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute bottom-0 left-0 z-20 text-left max-w-sm pointer-events-auto"
          >
            <div className="space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex items-baseline gap-2">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Countries:</span>
                <span className="text-white font-semibold tracking-wide text-sm">PAKISTAN</span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Age:</span>
                <span className="text-white font-semibold tracking-wide text-sm">20 YEARS OLD</span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Gender:</span>
                <span className="text-white font-semibold tracking-wide text-sm">MALE</span>
              </div>

              <div className="flex items-start gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase whitespace-nowrap">Major / Degree:</span>
                <span className="text-white font-semibold tracking-tight text-sm leading-snug">
                  BIOLOGICAL SCIENCE <span className="text-neutral-400 font-normal">(UVAS Lahore)</span>
                </span>
              </div>

              <div className="flex items-baseline gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase whitespace-nowrap">Email:</span>
                <a
                  href="mailto:ghullammuhmmad2006@gmail.com"
                  className="text-white hover:text-neutral-300 font-semibold text-sm font-mono transition truncate"
                >
                  ghullammuhmmad2006@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-neutral-800/80">
                <span className="text-neutral-500 text-xs tracking-wider uppercase">Contact:</span>
                <a
                  href="tel:03282801539"
                  className="text-white hover:text-neutral-300 font-semibold tracking-wide text-sm font-mono transition"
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

          {/* RIGHT-SIDE INTERACTIVE CTAs */}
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
              <span className="text-sm font-medium tracking-wide text-neutral-300 group-hover:text-white transition">
                Explore Qualifications
              </span>
              <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>

            {/* Direct Connect Quick Action */}
            <div className="flex items-center gap-2">
              <a
                href="mailto:ghullammuhmmad2006@gmail.com"
                className="group flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
                title="Send Email"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
                <span>Email</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
                <span>LinkedIn</span>
              </a>

              <a
                href="tel:03282801539"
                className="group flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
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
                className="flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-lg transition shadow-sm"
              >
                <Star className="w-3.5 h-3.5 text-neutral-400 group-hover:text-amber-400 transition" />
                <span>Leave a Review</span>
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
