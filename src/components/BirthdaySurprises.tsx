import React, { useState } from 'react';
import { SurpriseBalloon } from '../types';
import { Sparkles, Cake, Gift, Heart, PartyPopper, Check, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/audioSynth';

const INITIAL_BALLOONS: SurpriseBalloon[] = [
  {
    id: 'b1',
    x: 15,
    y: 20,
    color: 'from-rose-500 to-pink-500',
    emoji: '🎈',
    message: 'Secret Wish #1: You are my most favorite notification in the entire world! 💖',
    popped: false,
  },
  {
    id: 'b2',
    x: 40,
    y: 10,
    color: 'from-purple-500 to-indigo-500',
    emoji: '🎈',
    message: 'Secret Wish #2: May this year give you a million reasons to laugh until your tummy hurts! 🥳✨',
    popped: false,
  },
  {
    id: 'b3',
    x: 65,
    y: 15,
    color: 'from-amber-400 to-rose-400',
    emoji: '🎈',
    message: 'Secret Wish #3: 1 Free Lifetime Coupon for Unlimited Forehead Kisses & Warm Hugs! 🎟️🥰',
    popped: false,
  },
  {
    id: 'b4',
    x: 85,
    y: 25,
    color: 'from-pink-400 to-rose-600',
    emoji: '🎈',
    message: 'Secret Wish #4: No matter where life takes us, I will always choose you over and over again ❤️',
    popped: false,
  },
];

export const BirthdaySurprises: React.FC = () => {
  const [balloons, setBalloons] = useState<SurpriseBalloon[]>(INITIAL_BALLOONS);
  const [candlesLit, setCandlesLit] = useState<boolean>(true);
  const [wishMade, setWishMade] = useState<boolean>(false);
  const [revealedMessage, setRevealedMessage] = useState<string | null>(null);

  const handleBlowCandles = () => {
    setCandlesLit(false);
    setWishMade(true);
    romanticAudio.playChime(880);

    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fbbf24', '#38bdf8', '#a855f7', '#ffffff']
    });
  };

  const handleRelightCandles = () => {
    setCandlesLit(true);
    setWishMade(false);
  };

  const handlePopBalloon = (balloon: SurpriseBalloon) => {
    if (balloon.popped) return;

    setBalloons(prev =>
      prev.map(b => (b.id === balloon.id ? { ...b, popped: true } : b))
    );

    romanticAudio.playChime(740);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { x: balloon.x / 100, y: 0.4 }
    });

    setRevealedMessage(balloon.message);
  };

  return (
    <div className="w-full rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-rose-950/40 border border-rose-500/30 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center gap-3 pb-6 border-b border-rose-500/20">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
          <Cake className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-rose-100">
            Birthday Cake & Secret Surprises 🎂
          </h2>
          <p className="text-xs text-rose-300/70">
            Make a silent wish, blow out the candles, and pop surprise balloons!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8 items-center">
        {/* Interactive Cake Card */}
        <div className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl bg-slate-950/70 border border-rose-500/25 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
            Interactive Cake
          </div>

          {/* Cake Visual */}
          <div className="relative my-6 flex flex-col items-center">
            {/* Candles Flame */}
            <div className="flex items-center justify-center gap-4 mb-1">
              {[1, 2, 3].map((c) => (
                <div key={c} className="flex flex-col items-center">
                  {candlesLit ? (
                    <motion.div
                      animate={{ scale: [1, 1.25, 0.9, 1.1, 1], y: [0, -2, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: c * 0.2 }}
                      className="w-3.5 h-6 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white shadow-[0_0_15px_#f59e0b]"
                    />
                  ) : (
                    <div className="w-1.5 h-3 rounded-full bg-slate-600 mb-2 opacity-50" />
                  )}
                  <div className="w-2 h-7 bg-gradient-to-b from-rose-200 to-pink-400 rounded-sm shadow-sm" />
                </div>
              ))}
            </div>

            {/* Top Layer */}
            <div className="w-32 h-14 bg-gradient-to-r from-pink-300 via-rose-300 to-pink-400 rounded-2xl shadow-md border-t-4 border-rose-100 flex items-center justify-center relative">
              <span className="text-xs font-bold text-rose-900 tracking-wider">HBD 💖</span>
              <div className="absolute -bottom-2 inset-x-2 h-3 bg-rose-400/80 rounded-full" />
            </div>

            {/* Bottom Layer */}
            <div className="w-48 h-20 bg-gradient-to-r from-amber-100 via-rose-200 to-amber-100 rounded-2xl shadow-xl border-t-4 border-white flex items-center justify-center relative -mt-1">
              <span className="text-sm font-bold font-casual text-rose-950">
                May All Your Wishes Come True ✨
              </span>
              <div className="absolute -bottom-3 inset-x-0 h-4 bg-slate-900/60 rounded-full shadow-inner" />
            </div>
          </div>

          {/* Candle Action Button */}
          {candlesLit ? (
            <button
              onClick={handleBlowCandles}
              className="mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white text-sm font-semibold shadow-lg shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Flame className="w-4 h-4 text-amber-200 animate-pulse" />
              <span>Make a Wish & Blow Candles 🕯️</span>
            </button>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm font-medium animate-pulse">
                🎉 Candles blown! Your silent wish has been sent to the stars! ✨
              </div>
              <button
                onClick={handleRelightCandles}
                className="text-xs text-rose-300 hover:text-rose-100 underline"
              >
                Relight the candles 🕯️
              </button>
            </div>
          )}
        </div>

        {/* Surprise Balloons Section */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-950/70 border border-rose-500/25 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold font-heading text-rose-100 flex items-center gap-2">
                <Gift className="w-4 h-4 text-rose-400" />
                <span>Pop-A-Balloon Love Messages</span>
              </h3>
              <span className="text-xs text-slate-400">
                {balloons.filter(b => b.popped).length}/{balloons.length} Popped
              </span>
            </div>

            <p className="text-xs text-slate-300/80 mb-6">
              Click on each floating surprise balloon to pop it and uncover secret birthday love notes:
            </p>

            {/* Balloon Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {balloons.map((b, idx) => (
                <button
                  key={b.id}
                  onClick={() => handlePopBalloon(b)}
                  disabled={b.popped}
                  className={`relative p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group ${
                    b.popped
                      ? 'bg-slate-900 border-slate-800 text-slate-500 opacity-60'
                      : `bg-gradient-to-b ${b.color} border-white/30 text-white shadow-lg hover:scale-105 active:scale-95 animate-float-slow`
                  }`}
                  style={{ animationDelay: `${idx * 0.3}s` }}
                >
                  <span className="text-3xl filter drop-shadow">
                    {b.popped ? '💌' : '🎈'}
                  </span>
                  <span className="text-xs font-bold font-sans">
                    {b.popped ? 'Opened' : `Gift #${idx + 1}`}
                  </span>
                  {!b.popped && (
                    <span className="text-[10px] text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to Pop!
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Revealed Secret Message Display */}
          <div className="mt-6 min-h-[70px] p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-center">
            {revealedMessage ? (
              <motion.p
                key={revealedMessage}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs sm:text-sm font-medium font-casual text-rose-100 text-balance"
              >
                {revealedMessage}
              </motion.p>
            ) : (
              <span className="text-xs text-slate-500 italic">
                Pop a balloon above to read its hidden secret wish...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
