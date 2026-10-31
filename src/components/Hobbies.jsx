import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Coins, 
  Tv, 
  Gamepad2, 
  Flame, 
  Sparkles, 
  Search, 
  ExternalLink, 
  Compass, 
  Target,
  Crosshair,
  Volume2
} from 'lucide-react';

export default function Hobbies() {
  const [activeBanknoteSide, setActiveBanknoteSide] = useState('front');

  return (
    <section id="interests" className="py-16 sm:py-24 bg-[#121212] relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
            <span className="text-white">//</span> 03. Beyond The Screen & Lab
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Hobbies & Personal Interests
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-400 max-w-xl">
            Passions that stimulate curiosity, tactical focus, and appreciation for history, storytelling, and classic digital worlds.
          </p>
        </div>

        {/* 3 Prominent Focus Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">

          {/* ========================================================================= */}
          {/* 1. Historical & Vintage Banknote Collecting                                */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#171717] border border-neutral-800 rounded-2xl p-5 sm:p-6 hover:border-neutral-700 transition flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Coins className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-amber-300">
                  Numismatics
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                Vintage Banknote Collecting
              </h3>
              <p className="text-xs text-neutral-400 mb-4">
                Preserving monetary art, historical microprinting, and security engraving.
              </p>

              {/* Spotlight: 1984 Pakistani 5-Rupee Note */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-neutral-900 to-[#1e1c18] border border-amber-500/30 mb-4 relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-amber-300">
                      1984 Pakistani 5-Rupee Note
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400">SBP</span>
                </div>

                <div className="text-xs font-mono text-neutral-300 space-y-1.5 py-1.5">
                  <p className="text-[10px] sm:text-[11px] text-neutral-400 leading-snug">
                    <strong className="text-neutral-200">Portrait:</strong> Quaid-e-Azam Muhammad Ali Jinnah in national sherwani.
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-neutral-400 leading-snug">
                    <strong className="text-neutral-200">Reverse:</strong> Historic Khojak Tunnel (Balochistan) / mountain pass.
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-neutral-400 leading-snug">
                    <strong className="text-neutral-200">Features:</strong> Watermark window, embedded security thread, intaglio relief printing.
                  </p>
                </div>

                <div className="mt-2 pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                  <span>Archival Sleeve</span>
                  <span>Choice Crisp Uncirculated</span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed">
                Collecting vintage paper currency offers a tangible link to statecraft, economic history, and the evolution of anti-counterfeiting optics.
              </p>
            </div>

            <div className="mt-5 sm:mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Collection Focus:</span>
              <span className="text-neutral-200">South Asian & Vintage 1970–1990s</span>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* 2. Anime & Manga (One Piece)                                               */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#171717] border border-neutral-800 rounded-2xl p-5 sm:p-6 hover:border-neutral-700 transition flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                  <Tv className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-red-300">
                  Anime & Manga
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                One Piece (ワンピース)
              </h3>
              <p className="text-xs text-neutral-400 mb-4">
                Eiichiro Oda's masterwork of world-building, camaraderie, and liberty.
              </p>

              {/* Showcase Box */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-neutral-900 to-[#1f1717] border border-red-500/30 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-red-300 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" /> Straw Hat Pirates
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400">Grand Line</span>
                </div>

                <div className="space-y-2 text-xs text-neutral-300 py-1">
                  <p className="italic text-neutral-300 border-l-2 border-red-500/60 pl-2.5 my-1.5 text-[11px] sm:text-xs">
                    "If you don't take risks, you can't create a future."
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[10px] sm:text-[11px] font-mono pt-1">
                    <div className="bg-neutral-950/80 p-2 rounded border border-neutral-800">
                      <span className="text-neutral-500 block text-[9px] uppercase">Peak Form</span>
                      <span className="text-white font-semibold">Sun God Nika</span>
                    </div>
                    <div className="bg-neutral-950/80 p-2 rounded border border-neutral-800">
                      <span className="text-neutral-500 block text-[9px] uppercase">Core Theme</span>
                      <span className="text-white font-semibold">Unbounded Freedom</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed">
                Drawn to the intricate sociopolitical parallels, lore mysteries (Void Century, Ancient Weapons), and the relentless spirit of chasing seemingly impossible dreams.
              </p>
            </div>

            <div className="mt-5 sm:mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Favorite Sagas:</span>
              <span className="text-neutral-200">Marineford, Wano & Egghead</span>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* 3. Gaming (PUBG Mobile on PC & GTA: Vice City)                             */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#171717] border border-neutral-800 rounded-2xl p-5 sm:p-6 hover:border-neutral-700 transition flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-purple-300">
                  PC Gaming
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                Competitive & Nostalgic Gaming
              </h3>
              <p className="text-xs text-neutral-400 mb-4">
                Tactical combat pacing and retro 80s open-world synthwave classics.
              </p>

              {/* Game 1: PUBG Mobile on PC */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Crosshair className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-xs font-semibold text-white">PUBG Mobile (PC)</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    Tactical BR
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-neutral-400 leading-snug">
                  Keymapped precision aiming, micro-rotation strategies, zone timing, and low-latency network tuning on ThinkPad T480.
                </p>
              </div>

              {/* Game 2: GTA Vice City */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-neutral-900 to-[#221327] border border-pink-500/30">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span className="text-xs font-semibold text-white">GTA: Vice City</span>
                  </div>
                  <span className="text-[10px] font-mono text-pink-300 bg-pink-500/10 px-1.5 py-0.5 rounded">
                    Retro 80s
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-neutral-400 leading-snug">
                  Tommy Vercetti's neon Miami empire, timeless Flash FM & Wave 103 radio soundtrack, and peak sandbox nostalgia.
                </p>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Platform:</span>
              <span className="text-neutral-200">ThinkPad T480</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
