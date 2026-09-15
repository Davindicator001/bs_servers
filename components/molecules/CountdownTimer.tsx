'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SERVER_RELEASE_DATE } from '@/lib/data';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate?: string;
  className?: string;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate = SERVER_RELEASE_DATE,
  className = '',
}) => {
  const { t } = useLanguage();

  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) return null;

  const timerUnits = [
    { label: t.countdown?.days || 'Days', value: timeLeft.days },
    { label: t.countdown?.hours || 'Hours', value: timeLeft.hours },
    { label: t.countdown?.minutes || 'Mins', value: timeLeft.minutes },
    { label: t.countdown?.seconds || 'Secs', value: timeLeft.seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      className={`relative mx-auto mt-8 max-w-xl rounded-2xl border border-emerald-500/30 bg-black/60 p-6 backdrop-blur-xl shadow-[0_0_50px_-12px_rgba(52,211,153,0.3)] sm:p-8 ${className}`}
    >
      {/* Subtle glowing ambient light */}
      <div className="absolute inset-0 -z-10 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.15),transparent_70%)]" />

      {/* Header Badge */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400 sm:text-sm">
          <Clock className="h-4 w-4 animate-pulse text-emerald-400" />
          <span>{t.countdown?.title || 'SERVERS LAUNCH COUNTDOWN'}</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
          <Calendar className="h-3 w-3" />
          <span>{t.countdown?.subtitle || 'November 17, 2026'}</span>
        </div>
      </div>

      {/* Grid of countdown cards */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
        {timerUnits.map((unit) => (
          <div
            key={unit.label}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] py-3.5 px-2 transition-all duration-300 hover:border-emerald-400/40 hover:bg-emerald-500/10 sm:py-5"
          >
            <div className="text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-emerald-300 sm:text-4xl lg:text-5xl">
              {String(unit.value).padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/50 group-hover:text-white/80 sm:text-xs">
              {unit.label}
            </div>
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <div className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-white/50">
        <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
        <span>All 13 BS Realms servers will unlock simultaneously</span>
      </div>
    </motion.div>
  );
};

export default CountdownTimer;
