import React, { useState, useEffect } from 'react';
import { LetterConfig, PhotoItem, ThemeConfig, TimerConfig, ThemeId } from './types';
import {
  DEFAULT_LETTER,
  DEFAULT_PHOTOS,
  DEFAULT_TIMER,
  THEMES
} from './data/defaultContent';
import { LoveTreeCanvas } from './components/LoveTreeCanvas';
import { TypewriterLetter } from './components/TypewriterLetter';
import { LoveTimer } from './components/LoveTimer';
import { PhotoAlbum } from './components/PhotoAlbum';
import { BirthdaySurprises } from './components/BirthdaySurprises';
import { MusicController } from './components/MusicController';
import { TextEditorModal } from './components/TextEditorModal';
import { TimerEditorModal } from './components/TimerEditorModal';
import {
  Heart,
  Sparkles,
  Edit3,
  Calendar,
  Image as ImageIcon,
  Palette,
  RotateCcw,
  Share2,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_KEYS = {
  LETTER: 'hbd_letter_config_v1',
  TIMER: 'hbd_timer_config_v1',
  PHOTOS: 'hbd_photos_v1',
  THEME: 'hbd_theme_v1'
};

export default function App() {
  // State with LocalStorage fallbacks
  const [letterConfig, setLetterConfig] = useState<LetterConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LETTER);
      return saved ? JSON.parse(saved) : DEFAULT_LETTER;
    } catch {
      return DEFAULT_LETTER;
    }
  });

  const [timerConfig, setTimerConfig] = useState<TimerConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TIMER);
      return saved ? JSON.parse(saved) : DEFAULT_TIMER;
    } catch {
      return DEFAULT_TIMER;
    }
  });

  const [photos, setPhotos] = useState<PhotoItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PHOTOS);
      return saved ? JSON.parse(saved) : DEFAULT_PHOTOS;
    } catch {
      return DEFAULT_PHOTOS;
    }
  });

  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return (saved as ThemeId) || 'twilight';
    } catch {
      return 'twilight';
    }
  });

  // Modals state
  const [isTextEditorOpen, setIsTextEditorOpen] = useState<boolean>(false);
  const [isTimerEditorOpen, setIsTimerEditorOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const activeTheme = THEMES.find((t) => t.id === currentThemeId) || THEMES[0];

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LETTER, JSON.stringify(letterConfig));
    } catch {}
  }, [letterConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TIMER, JSON.stringify(timerConfig));
    } catch {}
  }, [timerConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PHOTOS, JSON.stringify(photos));
    } catch {}
  }, [photos]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, currentThemeId);
    } catch {}
  }, [currentThemeId]);

  // Photo handlers
  const handleAddPhoto = (photo: PhotoItem) => {
    setPhotos((prev) => [photo, ...prev]);
  };

  const handleUpdatePhoto = (id: string, updated: Partial<PhotoItem>) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all texts, photos and timers to original defaults?')) {
      setLetterConfig(DEFAULT_LETTER);
      setTimerConfig(DEFAULT_TIMER);
      setPhotos(DEFAULT_PHOTOS);
      setCurrentThemeId('twilight');
      localStorage.clear();
    }
  };

  const handleShareApp = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.8 }
      });
    }
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-b ${activeTheme.bgGradient} text-slate-100 transition-colors duration-700 relative overflow-x-hidden`}
    >
      {/* Decorative ambient background glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-10 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10 sm:space-y-12">
        {/* Top Navbar */}
        <header className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-3xl bg-slate-900/60 border border-rose-500/20 backdrop-blur-xl shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/30">
              <Heart className="w-5 h-5 fill-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold font-heading text-rose-100 flex items-center gap-2">
                <span>Love Smile</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-sans border border-rose-500/30 font-normal">
                  Memory Vault
                </span>
                <span className="text-sm">🌸</span>
              </h1>
              <p className="text-xs text-rose-300/70 font-sans">
                For {letterConfig.recipientName} {letterConfig.greetingEmoji}
              </p>
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Theme Selector */}
            <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-950/60 border border-slate-800">
              <Palette className="w-3.5 h-3.5 text-rose-400 ml-1.5" />
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setCurrentThemeId(theme.id)}
                  title={theme.name}
                  className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-all ${
                    currentThemeId === theme.id
                      ? 'bg-rose-500 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {theme.name.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Edit Letter Button */}
            <button
              onClick={() => setIsTextEditorOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-xs font-medium transition-all hover:scale-105"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Text</span>
            </button>

            {/* Share / Copy Link */}
            <button
              onClick={handleShareApp}
              title="Share Link"
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-medium transition-all"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied!' : 'Share'}</span>
            </button>

            {/* Reset Defaults */}
            <button
              onClick={handleResetAll}
              title="Reset All to Defaults"
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-700 text-xs transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* SECTION 1: Interactive Love Tree */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-rose-300/80 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Interactive Heart Blossom Tree</span>
            </h2>
            <span className="text-xs text-slate-400">
              Tap seed to grow • Click tree for heart bursts
            </span>
          </div>

          <LoveTreeCanvas
            accentColor={activeTheme.accentColor}
            canvasBgColor={activeTheme.canvasBg}
            themeId={currentThemeId}
          />
        </section>

        {/* SECTION 2: Romantic Typewriter Letter */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-rose-300/80 flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-rose-400" />
              <span>Personalized Birthday Letter</span>
            </h2>
            <button
              onClick={() => setIsTextEditorOpen(true)}
              className="text-xs text-rose-400 hover:text-rose-300 underline font-medium"
            >
              Click here to edit text lines ✍️
            </button>
          </div>

          <TypewriterLetter
            config={letterConfig}
            onOpenEditor={() => setIsTextEditorOpen(true)}
            accentColor={activeTheme.accentColor}
          />
        </section>

        {/* SECTION 3: Live Love Timer */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-rose-300/80 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-rose-400" />
              <span>Special Moment Counter</span>
            </h2>
            <button
              onClick={() => setIsTimerEditorOpen(true)}
              className="text-xs text-rose-400 hover:text-rose-300 underline font-medium"
            >
              Customize date ⏰
            </button>
          </div>

          <LoveTimer
            config={timerConfig}
            onOpenTimerEdit={() => setIsTimerEditorOpen(true)}
          />
        </section>

        {/* SECTION 4: Pyara sa Photo Album */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-rose-300/80 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-rose-400" />
              <span>Sweet Memory Photo Album</span>
            </h2>
            <span className="text-xs text-slate-400">
              Upload personal photos or choose aesthetic moments
            </span>
          </div>

          <PhotoAlbum
            photos={photos}
            onAddPhoto={handleAddPhoto}
            onUpdatePhoto={handleUpdatePhoto}
            onDeletePhoto={handleDeletePhoto}
          />
        </section>

        {/* SECTION 5: Birthday Surprises & Cake */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-rose-300/80 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Birthday Celebration & Secret Surprises</span>
            </h2>
            <span className="text-xs text-slate-400">Blow candles & pop balloons</span>
          </div>

          <BirthdaySurprises />
        </section>

        {/* Footer with Lakshya & Love Smile Credit */}
        <footer className="text-center py-8 border-t border-rose-500/20 text-xs text-rose-300/80 font-sans space-y-2.5">
          <p className="flex items-center justify-center gap-1.5 text-sm font-medium text-rose-200">
            <span>Made with all the love in the universe for</span>
            <span className="font-semibold text-rose-300 underline decoration-rose-400/50">{letterConfig.recipientName}</span>
            <span>❤️</span>
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900/90 border border-rose-500/30 text-xs text-slate-300 shadow-xl backdrop-blur-md">
            <span className="text-rose-400 font-semibold tracking-wide">Love Smile</span>
            <span className="text-slate-600">•</span>
            <span>Created with ❤️ by <strong className="text-rose-300 font-semibold">Lakshya</strong></span>
          </div>

          <p className="mt-2 text-slate-500 text-[11px]">
            Interactive Heart Blossom Tree • Custom Typewriter • Photo Memory Vault
          </p>
        </footer>
      </div>

      {/* Persistent Floating Music Controller */}
      <MusicController />

      {/* Customization Modals */}
      <TextEditorModal
        isOpen={isTextEditorOpen}
        onClose={() => setIsTextEditorOpen(false)}
        config={letterConfig}
        onSave={(updated) => setLetterConfig(updated)}
      />

      <TimerEditorModal
        isOpen={isTimerEditorOpen}
        onClose={() => setIsTimerEditorOpen(false)}
        config={timerConfig}
        onSave={(updated) => setTimerConfig(updated)}
      />
    </div>
  );
}
