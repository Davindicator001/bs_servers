'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Calendar, ShieldCheck, MessageCircle, AlertTriangle } from 'lucide-react';
import { InnerGroup, MAIN_WHATSAPP_LINK } from '@/lib/data';
import { useLanguage } from '@/context/LanguageContext';

interface ServerInfoModalProps {
  isOpen: boolean;
  group: InnerGroup | null;
  onClose: () => void;
}

export const ServerInfoModal: React.FC<ServerInfoModalProps> = ({
  isOpen,
  group,
  onClose,
}) => {
  const { t } = useLanguage();

  if (!isOpen || !group) return null;

  const desc = t.descriptions?.[group.name] || '';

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
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-neutral-900 via-black to-black p-6 shadow-2xl sm:p-8"
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.15),transparent_70%)]" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 end-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Content */}
            <div className="text-center">
              {/* Coming Soon Badge */}
              <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {t.serverModal?.badge || 'COMING SOON'}
              </div>

              {/* Server Name */}
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {group.name}
              </h3>

              {group.mature && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-red-500/50 bg-red-950/60 px-2.5 py-1 text-xs font-semibold text-red-400">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {t.groups.warning || '18+ Strictly Required'}
                </div>
              )}

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                {desc}
              </p>

              {/* Availability Notice Box */}
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-start">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {t.serverModal?.title || 'Server Availability Notice'}
                    </h4>
                    <p className="mt-1 text-xs leading-normal text-white/60">
                      {t.serverModal?.subtitle || 'This server is currently being forged and will be available on December 23, 2026.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Community WhatsApp CTA */}
              <p className="mt-6 text-xs text-white/50">
                {t.serverModal?.note || 'All realms and innergroups are scheduled to launch together. Join our community chat for announcements!'}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={MAIN_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-400 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.nav?.join || 'Join WhatsApp Community'}
                </a>
                <button
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
                >
                  {t.serverModal?.close || 'Got It'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ServerInfoModal;
