import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Qualifications from './components/Qualifications';
import Skills from './components/Skills';
import Hobbies from './components/Hobbies';
import VisitorCounter from './components/VisitorCounter';
import ReviewSystem from './components/ReviewSystem';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { 
  getStoredVisitorCount, 
  incrementVisitorCount, 
  getStoredReviews 
} from './utils/storage';
import { fetchReviews, incrementVisitorCounter } from './supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function App() {
  const [visitorCount, setVisitorCount] = useState(142);
  const [reviews, setReviews] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Initialize and synchronize with Supabase backend
  useEffect(() => {
    // 1. Initial local fallback state
    const localCount = incrementVisitorCount();
    setVisitorCount(localCount);

    const localReviews = getStoredReviews();
    setReviews(localReviews);

    // 2. Async sync with Supabase cloud database
    async function syncWithSupabase() {
      try {
        const [cloudReviews, cloudCount] = await Promise.all([
          fetchReviews(),
          incrementVisitorCounter()
        ]);

        if (cloudReviews && cloudReviews.length > 0) {
          setReviews(cloudReviews);
        }
        if (cloudCount) {
          setVisitorCount(cloudCount);
        }
      } catch (err) {
        console.warn('Supabase initial sync using local fallback', err);
      }
    }

    syncWithSupabase();
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-neutral-200 font-sans selection:bg-white selection:text-black">
      {/* Top Navbar */}
      <Navbar
        visitorCount={visitorCount}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Banner with White Halo Centerpiece */}
        <Hero
          avatarSrc="/avatar.jpg"
          onOpenReviewModal={() => setIsReviewModalOpen(true)}
        />

        {/* 2. Qualifications & Experience (UVAS, Mayo Hospital, Sukkur IBA, Coursera & Microsoft) */}
        <Qualifications />

        {/* 3. Technical Stack & Skills (ThinkPad T480, Zorin OS, C++, Python LLM, Huawei ONT, syvox-max) */}
        <Skills />

        {/* 4. Hobbies & Personal Interests (1984 5-Rupee Note, One Piece, PUBG Mobile PC & GTA Vice City) */}
        <Hobbies />

        {/* 5. Interactive Visitor Counter Meter */}
        <VisitorCounter
          count={visitorCount}
          onCountChange={(newCount) => setVisitorCount(newCount)}
        />

        {/* 6. Interactive Review & Feedback Box */}
        <ReviewSystem
          reviews={reviews}
          onReviewsUpdated={(updated) => setReviews(updated)}
        />

        {/* 7. Direct Contact & Professional Communications (Phone & LinkedIn) */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modal Quick Review Dialog */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReviewModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              className="relative w-full max-w-xl bg-[#171717] border border-neutral-800 rounded-2xl sm:rounded-3xl p-4 xs:p-6 sm:p-8 z-10 shadow-2xl max-h-[90vh] overflow-y-auto my-auto"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-800">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  Quick Endorsement Modal
                </span>
                <button
                  onClick={() => setIsReviewModalOpen(false)}
                  className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ReviewSystem
                reviews={reviews}
                onReviewsUpdated={(updated) => setReviews(updated)}
                isModal={true}
                onCloseModal={() => setIsReviewModalOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
