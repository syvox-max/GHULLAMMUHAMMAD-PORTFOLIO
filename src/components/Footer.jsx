import React, { useState, useEffect } from 'react';
import { ArrowUp, Mail, MapPin, Heart, Clock, Dna, Shield, Phone, ExternalLink } from 'lucide-react';
import { LinkedinIcon, WhatsappIcon, GithubIcon } from './SocialIcons';

export default function Footer() {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        setLocalTime(timeStr);
      } catch (e) {
        setLocalTime('09:30 AM PKT');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0e0e0e] border-t border-neutral-900 text-neutral-400 py-12 sm:py-16 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 sm:pb-12 border-b border-neutral-900">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-white text-lg font-bold">
              <span className="text-neutral-500">//</span> GM
              <span className="text-xs text-neutral-400 font-normal pl-2 border-l border-neutral-800">
                Ghullam Muhammad
              </span>
            </div>
            <p className="text-neutral-400 max-w-md text-xs leading-relaxed font-sans">
              Undergraduate in Biological Science at the University of Veterinary and Animal Sciences (UVAS), Lahore. Clinical lab intern at Mayo Hospital Lahore, low-level hardware diagnostics specialist, and Python LLM developer.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 text-neutral-300">
              <div className="flex items-center gap-1.5 bg-neutral-900 px-2.5 py-1 rounded border border-neutral-800">
                <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Lahore, PK: {localTime || 'PKT'}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-neutral-900 px-2.5 py-1 rounded border border-neutral-800">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Pakistan</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <span className="text-white text-xs uppercase tracking-wider block font-semibold">
              Site Navigation
            </span>
            <ul className="space-y-1.5 text-neutral-400 text-xs">
              <li>
                <a href="#hero" className="hover:text-white transition">Overview & Halo</a>
              </li>
              <li>
                <a href="#qualifications" className="hover:text-white transition">UVAS & Mayo Hospital</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition">ThinkPad T480 & Linux</a>
              </li>
              <li>
                <a href="#interests" className="hover:text-white transition">1984 Banknote & One Piece</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition">Community Reviews</a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="space-y-2">
            <span className="text-white text-xs uppercase tracking-wider block font-semibold">
              Connect & Direct Channels
            </span>
            <ul className="space-y-2 text-neutral-400 text-xs">
              <li>
                <a
                  href="mailto:ghullammuhmmad2006@gmail.com"
                  className="group flex items-center gap-2 hover:text-white transition bg-neutral-900/60 hover:bg-neutral-850 p-2 rounded-lg border border-neutral-800 text-neutral-300"
                >
                  <Mail className="w-4 h-4 text-neutral-400 group-hover:text-white transition" />
                  <span className="truncate">ghullammuhmmad2006@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/ghullam-muhammad-119309423"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 hover:text-white transition bg-neutral-900/60 hover:bg-neutral-850 p-2 rounded-lg border border-neutral-800 text-neutral-300"
                >
                  <LinkedinIcon className="w-4 h-4 text-neutral-400 group-hover:text-white transition" />
                  <span className="truncate">ghullam-muhammad</span>
                  <ExternalLink className="w-3 h-3 text-neutral-500 ml-auto" />
                </a>
              </li>
              <li>
                <div className="flex items-center gap-1.5 bg-neutral-900/60 p-2 rounded-lg border border-neutral-800">
                  <a
                    href="tel:03282801539"
                    className="flex items-center gap-2 text-neutral-300 hover:text-white transition flex-1 font-mono text-[11px]"
                  >
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    <span>03282801539</span>
                  </a>
                  <a
                    href="https://wa.me/923282801539"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-neutral-400 hover:text-white bg-neutral-800/80 rounded"
                    title="WhatsApp"
                  >
                    <WhatsappIcon className="w-3 h-3 text-neutral-300" />
                  </a>
                </div>
              </li>
              <li>
                <a
                  href="https://github.com/syvox-max"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition bg-neutral-900/60 p-2 rounded-lg border border-neutral-800"
                >
                  <GithubIcon className="w-4 h-4 text-white" />
                  <span>github.com/syvox-max</span>
                </a>
              </li>
              <li>
                <div className="bg-neutral-900/60 p-2 rounded-lg border border-neutral-800 flex items-center gap-2">
                  <Dna className="w-4 h-4 text-emerald-400" />
                  <span className="truncate">UVAS Bio-Science Department</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-500 text-[11px] text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Ghullam Muhammad. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4">
            <span>Built with React + Vite + Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
