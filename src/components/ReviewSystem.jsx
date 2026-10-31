import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  Send, 
  ThumbsUp, 
  MessageSquare, 
  CheckCircle, 
  Sparkles, 
  User, 
  Clock, 
  Filter, 
  Heart,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { saveNewReview, toggleReviewLike } from '../utils/storage';
import { createReview, likeReview } from '../supabaseClient';

export default function ReviewSystem({ reviews, onReviewsUpdated, isModal = false, onCloseModal }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const ratingLabels = {
    1: 'Needs Improvement',
    2: 'Fair Experience',
    3: 'Good & Promising',
    4: 'Very Impressive',
    5: 'Exceptional & Highly Recommended'
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#ffffff', '#10b981', '#3b82f6', '#f59e0b']
      });
    } catch (e) {
      // Ignore if canvas not supported
    }
  };

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Please provide your name or moniker.';
    if (!comment.trim()) errs.comment = 'Please write a brief feedback comment.';
    else if (comment.trim().length < 5) errs.comment = 'Feedback must be at least 5 characters long.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // 1. Save directly to Supabase Backend
      let created = null;
      try {
        created = await createReview({ name, role, rating, comment });
      } catch (err) {
        console.warn('Supabase insertion failed, using local persistence fallback', err);
      }

      const newRev = created || {
        id: `rev-${Date.now()}`,
        name: name.trim(),
        role: role.trim() || 'Community Visitor',
        rating,
        comment: comment.trim(),
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        likes: 0,
        verified: true
      };

      // 2. Synchronize in state & local storage
      const updated = saveNewReview(newRev);
      onReviewsUpdated(updated);
      triggerConfetti();

      setName('');
      setRole('');
      setComment('');
      setRating(5);
      setSubmittedSuccess(true);
      setTimeout(() => {
        setSubmittedSuccess(false);
        if (isModal && onCloseModal) {
          onCloseModal();
        }
      }, 2200);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (id) => {
    const target = reviews.find((r) => r.id === id);
    const updated = toggleReviewLike(id);
    onReviewsUpdated(updated);

    try {
      await likeReview(id, target?.likes || 0);
    } catch (e) {
      // Local like already updated
    }
  };

  const filteredReviews = reviews.filter((r) => {
    if (selectedFilter === 'all') return true;
    return r.rating === parseInt(selectedFilter, 10);
  });

  const averageRating = (
    reviews.reduce((acc, curr) => acc + (curr.rating || 5), 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#121212] relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
              <span className="text-white">//</span> 04. Community Feedback & Endorsements
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Interactive Reviews & Feedback
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400 max-w-xl">
              Leave your feedback, rate collaborations, or share your thoughts. All reviews are stored in real-time in client persistence.
            </p>
          </div>

          {/* Average Rating Scorecard */}
          <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 w-full sm:w-auto shadow-md">
            <div className="text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">{averageRating}</span>
              <span className="text-[11px] sm:text-xs text-neutral-500 block font-mono">/ 5.0</span>
            </div>
            <div className="border-l border-neutral-800 pl-3">
              <div className="flex items-center gap-1 text-amber-400 mb-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-[11px] font-mono text-neutral-400">
                Based on {reviews.length} authentic entries
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout: Form on Left, Feed on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* ========================================================================= */}
          {/* FORM: Leave a Review                                                     */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 bg-[#171717] border border-neutral-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-neutral-800">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Leave Your Review</h3>
                <p className="text-xs text-neutral-400">Rate your experience or collaboration</p>
              </div>
            </div>

            {submittedSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center justify-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Thank You for Your Feedback!</h4>
                <p className="text-xs text-neutral-400 max-w-xs">
                  Your review has been saved in local browser persistence and prepended to the live feed.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Star rating selector */}
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                    Your Rating <span className="text-red-400">*</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 rounded-md hover:bg-white/5 transition text-neutral-600 focus:outline-none touch-manipulation"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              (hoverRating || rating) >= star
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-neutral-700'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-mono text-neutral-300 w-full xs:w-auto xs:ml-2 mt-1 xs:mt-0">
                      {ratingLabels[hoverRating || rating]}
                    </span>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Salman / Hamza Ali"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-neutral-600 transition"
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1 font-mono">{errors.name}</p>}
                </div>

                {/* Role / Relation */}
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                    Affiliation / Relationship <span className="text-neutral-600">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. UVAS Classmate, Mayo Hospital Colleague, Client"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-neutral-600 transition"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                    Your Feedback <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts on Ghullam's biological science rigor, ThinkPad diagnostics, or collaborative spirit..."
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-white focus:outline-none rounded-xl p-3.5 text-base sm:text-sm text-white placeholder-neutral-600 resize-none transition"
                  />
                  {errors.comment && <p className="text-xs text-red-400 mt-1 font-mono">{errors.comment}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition shadow-md active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Send className={`w-4 h-4 ${isSubmitting ? 'animate-spin' : ''}`} />
                  <span>{isSubmitting ? 'Saving to Supabase...' : 'Submit Live Review'}</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] font-mono text-neutral-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Backed by Supabase Cloud Database</span>
                </div>
              </form>
            )}
          </div>

          {/* ========================================================================= */}
          {/* FEED: Live Community Feed                                                */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Filter toolbar */}
            <div className="flex items-center justify-between gap-3 p-3 bg-neutral-900/60 border border-neutral-800 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                <Filter className="w-3.5 h-3.5" />
                <span>Filter:</span>
              </div>
              <div className="flex items-center gap-1">
                {[
                  { id: 'all', label: 'All Reviews' },
                  { id: '5', label: '5 Stars ★' },
                  { id: '4', label: '4 Stars ★' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFilter(f.id)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-lg transition ${
                      selectedFilter === f.id
                        ? 'bg-white text-black font-semibold'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Reviews */}
            <div className="space-y-3.5 max-h-[640px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {filteredReviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#171717] border border-neutral-800 hover:border-neutral-700/80 rounded-2xl p-5 transition shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white font-mono font-bold text-xs">
                          {rev.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-sm font-bold text-white">{rev.name}</h4>
                            {rev.verified && (
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" title="Verified Review" />
                            )}
                          </div>
                          <span className="text-[11px] text-neutral-400 block font-mono">
                            {rev.role}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-neutral-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-neutral-500 font-mono mt-0.5 block">
                          {rev.date}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-3">
                      "{rev.comment}"
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs font-mono text-neutral-500">
                      <span className="text-[10px]">Client Persistence Verified</span>
                      <button
                        type="button"
                        onClick={() => handleLike(rev.id)}
                        className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition px-2 py-1 rounded hover:bg-neutral-800/60"
                      >
                        <Heart className="w-3.5 h-3.5 text-red-400" />
                        <span>{rev.likes || 0}</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
