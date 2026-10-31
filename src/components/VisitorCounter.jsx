import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Eye, PlusCircle, RotateCcw, Activity, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { forceIncrementVisitor, resetVisitorCount } from '../utils/storage';

export default function VisitorCounter({ count, onCountChange }) {
  const [pulse, setPulse] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleSimulate = () => {
    const updated = forceIncrementVisitor();
    onCountChange(updated);
    setPulse(true);
    setFeedback('+1 Visitor logged & stored in localStorage');
    setTimeout(() => {
      setPulse(false);
      setFeedback('');
    }, 2500);
  };

  const handleReset = () => {
    if (window.confirm('Reset the visitor counter to base 100?')) {
      const reset = resetVisitorCount();
      onCountChange(reset);
      setFeedback('Counter reset to base 100');
      setTimeout(() => setFeedback(''), 2500);
    }
  };

  return (
    <section id="visitor-counter" className="py-14 sm:py-20 bg-[#121212] relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-b from-[#181818] to-[#141414] border border-neutral-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            
            {/* Left Content */}
            <div className="text-center lg:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>Live Real-Time Meter</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Interactive Visitor Counter
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Persistent telemetry meter utilizing React state and client-side <code className="text-neutral-200 font-mono bg-neutral-900 px-1.5 py-0.5 rounded text-xs">localStorage</code>. Each visit automatically increments the live tally in real-time.
              </p>

              {/* Status pills */}
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-1.5 bg-neutral-900/80 border border-neutral-800 px-2.5 py-1 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>State: Active & Synchronized</span>
                </div>
                <div className="flex items-center gap-1.5 bg-neutral-900/80 border border-neutral-800 px-2.5 py-1 rounded-md">
                  <Activity className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Auto-increments on page load</span>
                </div>
              </div>

              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-xs font-mono text-emerald-400 font-medium"
                >
                  ✓ {feedback}
                </motion.div>
              )}
            </div>

            {/* Right Counter Display & Controls */}
            <div className="flex flex-col items-center gap-4 sm:gap-5 w-full lg:w-auto">
              {/* Massive Counter Dial */}
              <motion.div
                animate={pulse ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
                className="relative bg-neutral-950 border border-neutral-700/80 rounded-2xl px-5 sm:px-8 py-5 sm:py-6 flex flex-col items-center justify-center shadow-2xl w-full max-w-[280px] sm:max-w-[340px]"
              >
                <div className="flex items-center gap-2 text-neutral-400 text-xs font-mono uppercase tracking-wider mb-1">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Total Site Visitors</span>
                </div>
                
                {/* Big Count Number */}
                <div className="text-4xl xs:text-5xl sm:text-6xl font-black font-mono tracking-tight text-white flex items-center gap-1">
                  <span className="text-neutral-500 font-light select-none">#</span>
                  <span>{count.toLocaleString()}</span>
                </div>

                <div className="mt-2 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-neutral-500 text-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="truncate">Persistent client telemetry</span>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 xs:gap-3 w-full justify-center">
                <button
                  onClick={handleSimulate}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-semibold font-mono transition shadow-md active:scale-95"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Simulate Visit (+1)</span>
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 text-xs font-mono transition"
                  title="Reset counter for demonstration"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
