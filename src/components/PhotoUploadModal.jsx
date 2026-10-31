import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, RotateCcw, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { saveCustomAvatar, resetAvatarToDefault } from '../utils/storage';

export default function PhotoUploadModal({ isOpen, onClose, currentAvatar, onAvatarUpdated }) {
  const [preview, setPreview] = useState(currentAvatar);
  const [filterMode, setFilterMode] = useState('normal');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileSelect = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleSave = () => {
    saveCustomAvatar(preview);
    onAvatarUpdated(preview);
    onClose();
  };

  const handleReset = () => {
    const defaultImg = resetAvatarToDefault();
    setPreview(defaultImg);
    setFilterMode('normal');
    onAvatarUpdated(defaultImg);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#181818] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden p-6 text-neutral-200 z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <ImageIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white tracking-wide">Update Centerpiece Photo</h3>
                <p className="text-xs text-neutral-400">Personalize or update the hero circular portrait</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Halo Preview Sandbox */}
          <div className="py-6 flex flex-col items-center justify-center">
            <div className="relative w-44 h-44 rounded-full bg-white flex items-center justify-center p-1.5 shadow-halo-sm">
              <div className="w-full h-full rounded-full overflow-hidden bg-neutral-900 border-2 border-white/80 relative">
                <img
                  src={preview}
                  alt="Avatar Preview"
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    filterMode === 'grayscale' ? 'grayscale contrast-125' :
                    filterMode === 'vibrant' ? 'saturate-150 contrast-105' :
                    filterMode === 'cyber' ? 'hue-rotate-15 contrast-125' : ''
                  }`}
                />
              </div>
              <span className="absolute -bottom-2 bg-neutral-900/90 border border-neutral-700 text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full text-white font-mono">
                Live Preview
              </span>
            </div>
          </div>

          {/* Dropzone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition ${
              isDragging ? 'border-white bg-white/5' : 'border-neutral-800 hover:border-neutral-600 bg-neutral-900/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileSelect(e.target.files[0]);
                }
              }}
            />
            <div className="flex flex-col items-center gap-2">
              <Upload className="w-6 h-6 text-neutral-400" />
              <p className="text-sm font-medium text-white">
                Click to browse or drag & drop photo
              </p>
              <p className="text-xs text-neutral-500">
                Supports PNG, JPG, WEBP (Saved locally in your browser)
              </p>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="mt-4 pt-3 border-t border-neutral-800/80">
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
              <span className="font-mono uppercase tracking-wider text-[11px]">Aesthetic Style:</span>
              <span className="text-[11px] text-neutral-500">Instant visual grade</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'normal', label: 'Original' },
                { id: 'grayscale', label: 'B&W Minimal' },
                { id: 'vibrant', label: 'Vibrant' },
                { id: 'cyber', label: 'Cyber Contrast' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setFilterMode(filter.id)}
                  className={`py-1.5 px-2 text-xs rounded-lg font-medium border transition ${
                    filterMode === filter.id
                      ? 'bg-white text-black border-white'
                      : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-neutral-800">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-2 text-xs text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition"
              title="Reset to Ghullam's original photo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Default
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white text-black hover:bg-neutral-200 rounded-lg transition shadow-sm"
              >
                <Check className="w-3.5 h-3.5" />
                Apply Avatar
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
