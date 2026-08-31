import React, { useState, useEffect, useRef } from 'react';
import { LetterConfig } from '../types';
import { Edit3, Play, RotateCcw, Copy, Check, Heart, Sparkles, Feather } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TypewriterLetterProps {
  config: LetterConfig;
  onOpenEditor: () => void;
  accentColor?: string;
}

export const TypewriterLetter: React.FC<TypewriterLetterProps> = ({
  config,
  onOpenEditor,
  accentColor = '#f43f5e',
}) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [currentCharIndex, setCurrentCharIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const typingTimeoutRef = useRef<number | null>(null);

  // Restart typing whenever lines or config changes
  useEffect(() => {
    setDisplayedLines(new Array(config.lines.length).fill(''));
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsTyping(true);
  }, [config.lines, config.recipientName]);

  // Typing effect loop
  useEffect(() => {
    if (!isTyping) return;

    if (currentLineIndex >= config.lines.length) {
      setIsTyping(false);
      return;
    }

    const targetLine = config.lines[currentLineIndex] || '';

    if (currentCharIndex < targetLine.length) {
      typingTimeoutRef.current = window.setTimeout(() => {
        setDisplayedLines(prev => {
          const updated = [...prev];
          updated[currentLineIndex] = targetLine.slice(0, currentCharIndex + 1);
          return updated;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, config.typeSpeed || 40);
    } else {
      // Pause between lines
      typingTimeoutRef.current = window.setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, 350);
    }

    return () => {
      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [isTyping, currentLineIndex, currentCharIndex, config.lines, config.typeSpeed]);

  const handleReplay = () => {
    setDisplayedLines(new Array(config.lines.length).fill(''));
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsTyping(true);
  };

  const handleShowAll = () => {
    setDisplayedLines([...config.lines]);
    setIsTyping(false);
  };

  const handleCopy = () => {
    const fullText = `${config.recipientName} ${config.greetingEmoji}\n\n${config.lines.join('\n')}\n\n— ${config.signoff}\nFrom: ${config.senderName}`;
    navigator.clipboard.writeText(fullText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const getFontClass = () => {
    switch (config.fontChoice) {
      case 'handwriting':
        return 'font-handwriting text-2xl sm:text-3xl leading-relaxed tracking-wide';
      case 'casual':
        return 'font-casual text-2xl sm:text-3xl leading-relaxed';
      case 'serif':
        return 'font-serif-display text-lg sm:text-xl leading-loose';
      default:
        return 'font-sans-modern text-base sm:text-lg leading-relaxed';
    }
  };

  return (
    <div className="relative group w-full rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-rose-950/30 border border-rose-500/30 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl transition-all">
      {/* Decorative Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-rose-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-500/30 text-white">
            <Feather className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-rose-100">
                {config.recipientName}
              </h2>
              <span className="text-xl animate-pulse">{config.greetingEmoji}</span>
            </div>
            <p className="text-xs text-rose-300/70 font-sans">
              Special Love Letter & Birthday Wishes
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenEditor}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-xs sm:text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <Edit3 className="w-4 h-4 text-rose-300" />
            <span>Edit Text</span>
          </button>

          <button
            onClick={handleReplay}
            title="Replay Typewriter"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs transition-all hover:text-rose-400"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleCopy}
            title="Copy Wish Text"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs transition-all hover:text-rose-400"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Letter Body */}
      <div className="my-6 min-h-[220px] sm:min-h-[260px] flex flex-col justify-center">
        <div className={`space-y-3 sm:space-y-4 text-rose-100/90 ${getFontClass()}`}>
          {displayedLines.map((line, idx) => (
            <div
              key={idx}
              className="relative flex items-start gap-2 transition-all duration-300"
            >
              <span className="text-rose-400/60 select-none text-base sm:text-xl">❥</span>
              <span className="flex-1 drop-shadow-sm">
                {line}
                {isTyping && currentLineIndex === idx && (
                  <span className="inline-block w-2.5 h-6 ml-1 bg-rose-400 animate-pulse align-middle rounded-sm" />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer / Signoff */}
      <div className="pt-4 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 font-sans">
            {config.signoff}
          </span>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400 font-sans block">Sent with love by</span>
          <span className="text-sm font-semibold font-casual text-rose-200">
            {config.senderName}
          </span>
        </div>
      </div>

      {/* Quick skip button if still typing */}
      {isTyping && (
        <div className="mt-3 text-center">
          <button
            onClick={handleShowAll}
            className="text-xs text-rose-300/60 hover:text-rose-200 underline transition-all"
          >
            Skip animation (Show full letter)
          </button>
        </div>
      )}
    </div>
  );
};
