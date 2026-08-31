import React, { useState } from 'react';
import { LetterConfig } from '../types';
import { LETTER_TEMPLATES, DEFAULT_LETTER } from '../data/defaultContent';
import {
  X,
  Plus,
  Trash2,
  Sparkles,
  Type,
  RotateCcw,
  Check,
  Feather,
  Smile,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/audioSynth';

interface TextEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: LetterConfig;
  onSave: (updated: LetterConfig) => void;
}

export const TextEditorModal: React.FC<TextEditorModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [draft, setDraft] = useState<LetterConfig>({ ...config });
  const [selectedTemplateIndex, setSelectedTemplateIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleLineChange = (index: number, value: string) => {
    const updated = [...draft.lines];
    updated[index] = value;
    setDraft({ ...draft, lines: updated });
  };

  const handleAddLine = () => {
    setDraft({ ...draft, lines: [...draft.lines, 'You make every moment magical ❤️'] });
  };

  const handleRemoveLine = (index: number) => {
    if (draft.lines.length <= 1) return;
    const updated = draft.lines.filter((_, i) => i !== index);
    setDraft({ ...draft, lines: updated });
  };

  const handleMoveLine = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= draft.lines.length) return;
    const updated = [...draft.lines];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setDraft({ ...draft, lines: updated });
  };

  const handleApplyTemplate = (idx: number) => {
    setSelectedTemplateIndex(idx);
    setDraft({ ...LETTER_TEMPLATES[idx].letter });
    romanticAudio.playChime(659.25);
  };

  const handleResetDefault = () => {
    setDraft({ ...DEFAULT_LETTER });
  };

  const handleSave = () => {
    onSave(draft);
    romanticAudio.playChime(783.99);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.6 }
    });
    onClose();
  };

  const EMOJI_OPTIONS = ['💞', '🎈', '💖', '🎂', '🌹', '✨', '🧸', '🥰', '💫', '💌', '🌸', '👑'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-rose-500/30 p-6 sm:p-8 shadow-2xl text-slate-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading text-rose-100">
                Customize Love Letter & Wishes ✍️
              </h3>
              <p className="text-xs text-rose-300/70">
                Edit lines, name, fonts, and romantic message templates
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Romantic Templates */}
        <div className="my-5">
          <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider mb-2">
            Quick Ready-Made Templates:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LETTER_TEMPLATES.map((tmpl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyTemplate(idx)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  selectedTemplateIndex === idx
                    ? 'border-rose-500 bg-rose-500/20 ring-1 ring-rose-500'
                    : 'border-slate-800 bg-slate-800/60 hover:border-rose-500/40 hover:bg-slate-800'
                }`}
              >
                <div className="text-xs sm:text-sm font-semibold text-rose-100 mb-0.5">
                  {tmpl.name}
                </div>
                <div className="text-[11px] text-slate-400 line-clamp-1">{tmpl.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Names & Emoji Section */}
        <div className="space-y-4 my-5 p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Recipient Name / Sweet Nickname:
              </label>
              <input
                type="text"
                value={draft.recipientName}
                onChange={(e) => setDraft({ ...draft, recipientName: e.target.value })}
                placeholder="e.g. My Love / Pari / Sweetheart"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-rose-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Greeting Emoji:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {EMOJI_OPTIONS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setDraft({ ...draft, greetingEmoji: em })}
                    className={`w-8 h-8 rounded-lg text-sm flex items-center justify-center transition-all ${
                      draft.greetingEmoji === em
                        ? 'bg-rose-500 text-white scale-110 shadow'
                        : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Sender Name / Signature:
              </label>
              <input
                type="text"
                value={draft.senderName}
                onChange={(e) => setDraft({ ...draft, senderName: e.target.value })}
                placeholder="e.g. Yours Forever ❤️"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-rose-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Closing Signoff Note:
              </label>
              <input
                type="text"
                value={draft.signoff}
                onChange={(e) => setDraft({ ...draft, signoff: e.target.value })}
                placeholder="e.g. Always with you ❤️"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-rose-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>
        </div>

        {/* Message Lines Editor */}
        <div className="my-5 space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider">
              Typewriter Lines ({draft.lines.length} lines):
            </label>
            <button
              type="button"
              onClick={handleAddLine}
              className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 font-semibold px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Line</span>
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {draft.lines.map((line, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 w-5 text-right font-mono">
                  {idx + 1}.
                </span>
                <input
                  type="text"
                  value={line}
                  onChange={(e) => handleLineChange(idx, e.target.value)}
                  placeholder={`Line ${idx + 1}...`}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-800/90 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />

                {/* Move up / down */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMoveLine(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveLine(idx, 'down')}
                    disabled={idx === draft.lines.length - 1}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveLine(idx)}
                    disabled={draft.lines.length <= 1}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 disabled:opacity-30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Font Choice & Typing Speed */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5 p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Font Style:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'handwriting', label: 'Dancing Script', sample: 'Romantic' },
                  { id: 'casual', label: 'Caveat', sample: 'Playful' },
                  { id: 'serif', label: 'Playfair Display', sample: 'Elegant' },
                  { id: 'modern', label: 'Plus Jakarta', sample: 'Modern' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDraft({ ...draft, fontChoice: f.id })}
                  className={`p-2 rounded-xl text-xs border text-left transition-all ${
                    draft.fontChoice === f.id
                      ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                      : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="font-semibold">{f.label}</div>
                  <div className="text-[10px] text-slate-500">{f.sample}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Typewriter Speed: {draft.typeSpeed}ms
            </label>
            <div className="flex items-center gap-3 mt-4">
              <span className="text-xs text-slate-500">Fast (20ms)</span>
              <input
                type="range"
                min={20}
                max={90}
                step={5}
                value={draft.typeSpeed}
                onChange={(e) => setDraft({ ...draft, typeSpeed: Number(e.target.value) })}
                className="flex-1 accent-rose-500 cursor-pointer"
              />
              <span className="text-xs text-slate-500">Slow (90ms)</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={handleResetDefault}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-rose-300 text-xs transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Original</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-semibold shadow-lg shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Apply & Save</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
