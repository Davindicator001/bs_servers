'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Bell, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ComingSoonModalProps {
  isOpen: boolean;
  platformName: string;
  onClose: () => void;
}

export const ComingSoonModal: React.FC<ComingSoonModalProps> = ({
  isOpen,
  platformName,
  onClose,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-neutral-900 via-black to-black p-6 shadow-2xl text-center sm:p-8"
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.15),transparent_70%)]" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 end-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Icon */}
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <Sparkles className="h-7 w-7" />
            </div>

            {/* Coming Soon Badge */}
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Bell className="h-3.5 w-3.5" />
              {t.socialModal?.badge || 'COMING SOON'}
            </div>

            {/* Platform Title */}
            <h3 className="text-2xl font-bold tracking-tight text-white">
              {platformName}
            </h3>

            {/* Subtitle */}
            <p className="mt-3 text-sm text-white/70">
              {t.socialModal?.subtitle?.replace('{platform}', platformName) ||
                `Our official presence on ${platformName} is coming soon!`}
            </p>

            {/* Note */}
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-xs text-white/60">
              {t.socialModal?.note || 'We are preparing awesome content, events, and community updates for this platform. Stay tuned!'}
            </div>

            {/* Action */}
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-transform hover:scale-[1.02]"
            >
              {t.socialModal?.close || 'Got It'}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ComingSoonModal;
