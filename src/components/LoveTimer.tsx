import React, { useState, useEffect } from 'react';
import { TimerConfig } from '../types';
import { Clock, Calendar, Heart, Sparkles, Edit2, Flame } from 'lucide-react';

interface LoveTimerProps {
  config: TimerConfig;
  onOpenTimerEdit: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isPast: boolean;
}

export const LoveTimer: React.FC<LoveTimerProps> = ({ config, onOpenTimerEdit }) => {
  const [time, setTime] = useState<TimeRemaining>({
    days: 577,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
    isPast: true
  });

  useEffect(() => {
    const calculateTime = () => {
      const targetTime = new Date(config.startDate).getTime();
      const now = Date.now();
      let diff = 0;
      let isPast = true;

      if (config.mode === 'since_met') {
        diff = Math.max(0, now - targetTime);
        isPast = true;
      } else {
        diff = targetTime - now;
        isPast = diff <= 0;
        diff = Math.max(0, diff);
      }

      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / (24 * 3600));
      const hours = Math.floor((totalSec % (24 * 3600)) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      setTime({
        days,
        hours,
        minutes,
        seconds,
        totalSeconds: totalSec,
        isPast
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [config.startDate, config.mode]);

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-r from-rose-950/60 via-slate-900/80 to-purple-950/60 border border-rose-500/30 p-6 sm:p-8 shadow-xl backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-rose-100 flex items-center gap-2">
              <span>{config.title}</span>
              <span className="text-rose-400">❤️</span>
            </h3>
            <p className="text-xs text-rose-300/70">{config.subtitle}</p>
          </div>
        </div>

        <button
          onClick={onOpenTimerEdit}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-xs font-medium transition-all"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>Change Date</span>
        </button>
      </div>

      {/* Clock Counter Flip Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
        {/* Days */}
        <div className="group relative rounded-2xl bg-slate-950/80 border border-rose-500/25 p-4 sm:p-5 shadow-lg transition-transform hover:-translate-y-1">
          <div className="absolute top-2 right-2 text-rose-500/40 text-xs font-mono">#01</div>
          <span className="block text-3xl sm:text-4xl md:text-5xl font-black font-sans-modern bg-gradient-to-b from-white via-rose-100 to-rose-300 bg-clip-text text-transparent tracking-tight">
            {time.days}
          </span>
          <span className="block mt-1 text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-300/80">
            Days
          </span>
        </div>

        {/* Hours */}
        <div className="group relative rounded-2xl bg-slate-950/80 border border-rose-500/25 p-4 sm:p-5 shadow-lg transition-transform hover:-translate-y-1">
          <div className="absolute top-2 right-2 text-rose-500/40 text-xs font-mono">#02</div>
          <span className="block text-3xl sm:text-4xl md:text-5xl font-black font-sans-modern bg-gradient-to-b from-white via-rose-100 to-rose-300 bg-clip-text text-transparent tracking-tight">
            {String(time.hours).padStart(2, '0')}
          </span>
          <span className="block mt-1 text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-300/80">
            Hours
          </span>
        </div>

        {/* Minutes */}
        <div className="group relative rounded-2xl bg-slate-950/80 border border-rose-500/25 p-4 sm:p-5 shadow-lg transition-transform hover:-translate-y-1">
          <div className="absolute top-2 right-2 text-rose-500/40 text-xs font-mono">#03</div>
          <span className="block text-3xl sm:text-4xl md:text-5xl font-black font-sans-modern bg-gradient-to-b from-white via-rose-100 to-rose-300 bg-clip-text text-transparent tracking-tight">
            {String(time.minutes).padStart(2, '0')}
          </span>
          <span className="block mt-1 text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-300/80">
            Minutes
          </span>
        </div>

        {/* Seconds */}
        <div className="group relative rounded-2xl bg-slate-950/80 border border-rose-500/25 p-4 sm:p-5 shadow-lg transition-transform hover:-translate-y-1">
          <div className="absolute top-2 right-2 text-rose-500/40 text-xs font-mono">#04</div>
          <span className="block text-3xl sm:text-4xl md:text-5xl font-black font-sans-modern bg-gradient-to-b from-rose-400 via-pink-300 to-amber-200 bg-clip-text text-transparent tracking-tight">
            {String(time.seconds).padStart(2, '0')}
          </span>
          <span className="block mt-1 text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-300/80">
            Seconds
          </span>
        </div>
      </div>

      {/* Sweet milestone highlight */}
      <div className="mt-4 pt-3 border-t border-rose-500/15 flex items-center justify-between text-xs text-rose-200/70">
        <div className="flex items-center gap-1.5 font-casual text-sm">
          <Flame className="w-4 h-4 text-amber-400" />
          <span>Every single heartbeat counts when it is with you ✨</span>
        </div>
        <div className="text-slate-400 text-xs hidden sm:block">
          Started: {new Date(config.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
        </div>
      </div>
    </div>
  );
};
