import React, { useState } from 'react';
import { TimerConfig } from '../types';
import { X, Clock, Calendar, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface TimerEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: TimerConfig;
  onSave: (updated: TimerConfig) => void;
}

export const TimerEditorModal: React.FC<TimerEditorModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [draft, setDraft] = useState<TimerConfig>({ ...config });

  if (!isOpen) return null;

  const formatDateForInput = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
    } catch {
      return '';
    }
  };

  const handleDateChange = (val: string) => {
    try {
      const d = new Date(val);
      if (!isNaN(d.getTime())) {
        setDraft({ ...draft, startDate: d.toISOString() });
      }
    } catch {}
  };

  const handlePresetDays = (daysAgo: number, title: string) => {
    const d = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
    setDraft({
      ...draft,
      startDate: d.toISOString(),
      mode: 'since_met',
      title
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg rounded-3xl bg-slate-900 border border-rose-500/30 p-6 sm:p-8 shadow-2xl text-slate-100"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-rose-400" />
            <h3 className="text-xl font-bold font-heading text-rose-100">
              Customize Love Timer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 my-6">
          {/* Mode Toggle */}
          <div>
            <label className="text-xs text-rose-300 font-semibold uppercase tracking-wider block mb-2">
              Counter Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDraft({ ...draft, mode: 'since_met' })}
                className={`p-3 rounded-2xl border text-xs font-semibold transition-all ${
                  draft.mode === 'since_met'
                    ? 'border-rose-500 bg-rose-500/20 text-rose-200 shadow'
                    : 'border-slate-800 bg-slate-800 text-slate-400'
                }`}
              >
                💕 Days Since We Met / Fell in Love
              </button>
              <button
                type="button"
                onClick={() => setDraft({ ...draft, mode: 'countdown_birthday' })}
                className={`p-3 rounded-2xl border text-xs font-semibold transition-all ${
                  draft.mode === 'countdown_birthday'
                    ? 'border-rose-500 bg-rose-500/20 text-rose-200 shadow'
                    : 'border-slate-800 bg-slate-800 text-slate-400'
                }`}
              >
                🎂 Countdown to Birthday
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div>
            <span className="text-xs text-slate-400 block mb-1.5 font-medium">Quick Presets:</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handlePresetDays(577, 'Days of Loving You')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700"
              >
                ✨ 577 Days (Original)
              </button>
              <button
                type="button"
                onClick={() => handlePresetDays(365, '365 Days of Sweet Love')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700"
              >
                🌹 1 Year Together
              </button>
              <button
                type="button"
                onClick={() => handlePresetDays(100, '100 Golden Days')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700"
              >
                💖 100 Days Milestone
              </button>
            </div>
          </div>

          {/* Date Picker Input */}
          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Pick Target Date & Time</label>
            <input
              type="datetime-local"
              value={formatDateForInput(draft.startDate)}
              onChange={(e) => handleDateChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Title & Subtitle */}
          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Timer Header Title</label>
            <input
              type="text"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Subtitle / Love Note</label>
            <input
              type="text"
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(draft);
              onClose();
            }}
            className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-semibold shadow-lg shadow-rose-500/30 hover:scale-105"
          >
            <Check className="w-4 h-4" />
            <span>Save Timer</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
