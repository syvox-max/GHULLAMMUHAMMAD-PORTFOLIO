import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageSquareHeart, Mail, Phone, ExternalLink } from 'lucide-react';
import { LinkedinIcon } from './SocialIcons';

export default function Navbar({ visitorCount, onOpenReviewModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Overview', href: '#hero' },
    { label: 'Qualifications', href: '#qualifications' },
    { label: 'Skills & Architecture', href: '#skills' },
    { label: 'Interests', href: '#interests' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#121212]/95 backdrop-blur-md border-b border-neutral-800/80 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
          className="group flex items-center gap-2 text-white shrink-0"
        >
          <div className="font-mono text-lg xs:text-xl font-bold tracking-tighter flex items-center gap-1 group-hover:text-white transition">
            <span className="text-neutral-500 font-mono">//</span>
            <span className="text-white">GM</span>
          </div>
          <div className="hidden sm:flex flex-col border-l border-neutral-800 pl-2.5">
            <span className="text-xs font-semibold tracking-wide text-neutral-200 leading-none">Ghullam Muhammad</span>
            <span className="text-[10px] text-neutral-500 font-mono leading-tight mt-0.5">Biological Science • UVAS</span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="px-3 py-1.5 text-xs lg:text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Action Cluster: Live Visitor Badge + Monochromatic Connect Shortcuts */}
        <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-2.5">
          {/* Live Visitor Count Badge */}
          <a
            href="#visitor-counter"
            onClick={(e) => { e.preventDefault(); handleNavClick('#visitor-counter'); }}
            className="flex items-center gap-1.5 xs:gap-2 px-2 xs:px-2.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 text-xs font-mono transition shadow-sm group shrink-0"
            title="Total Visitors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] text-neutral-400 hidden xl:inline">Visitors:</span>
            <span className="font-semibold text-white group-hover:text-neutral-100 transition text-[11px] xs:text-xs">
              {visitorCount.toLocaleString()}
            </span>
          </a>

          {/* Email Shortcut (Monochrome theme matching) */}
          <a
            href="mailto:ghullammuhmmad2006@gmail.com"
            className="group hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-mono transition"
            title="Email Ghullam: ghullammuhmmad2006@gmail.com"
          >
            <Mail className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
            <span>Email</span>
          </a>

          {/* LinkedIn Button (Monochrome theme matching) */}
          <a
            href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-mono transition"
            title="Ghullam Muhammad's LinkedIn"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
            <span>LinkedIn</span>
          </a>

          {/* Direct Call Button (Monochrome theme matching) */}
          <a
            href="tel:03282801539"
            className="group hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-mono transition"
            title="Call 03282801539"
          >
            <Phone className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition" />
            <span>03282801539</span>
          </a>

          {/* Feedback CTA */}
          <button
            onClick={onOpenReviewModal}
            className="flex items-center gap-1.5 px-2.5 xs:px-3.5 py-1.5 text-xs font-medium rounded-lg bg-white text-black hover:bg-neutral-200 transition font-sans shadow-sm shrink-0"
          >
            <MessageSquareHeart className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Review</span>
          </button>

          {/* Mobile menu hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition shrink-0"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-neutral-800 bg-[#141414] px-4 pt-3 pb-5 space-y-2"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="w-full text-left px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800/60 rounded-lg transition"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-neutral-800 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white rounded-lg"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-neutral-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="tel:03282801539"
                  className="flex items-center justify-center gap-1.5 py-2 text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white rounded-lg"
                >
                  <Phone className="w-3.5 h-3.5 text-neutral-400" />
                  <span>03282801539</span>
                </a>
              </div>

              <a
                href="mailto:ghullammuhmmad2006@gmail.com"
                className="w-full flex items-center justify-center gap-2 py-2 text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white rounded-lg"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-400" />
                <span>ghullammuhmmad2006@gmail.com</span>
              </a>

              <button
                onClick={() => { setMobileMenuOpen(false); onOpenReviewModal(); }}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium bg-white text-black rounded-lg"
              >
                <MessageSquareHeart className="w-3.5 h-3.5" />
                Leave a Review & Rating
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
