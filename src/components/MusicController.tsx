import React, { useState, useEffect, useRef } from 'react';
import { romanticAudio } from '../utils/audioSynth';
import { Music, Volume2, VolumeX, Play, Pause, Upload, Sparkles, Disc } from 'lucide-react';

export const MusicController: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(romanticAudio.getIsPlaying());
  const [volume, setVolume] = useState<number>(0.6);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [customTrackName, setCustomTrackName] = useState<string>('Acoustic Love Chords (Canon Melody)');
  const [showPanel, setShowPanel] = useState<boolean>(false);
  const audioFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubscribe = romanticAudio.onStateChange((playing) => {
      setIsPlaying(playing);
    });
    return () => unsubscribe();
  }, []);

  const togglePlay = () => {
    const nextState = romanticAudio.toggle();
    setIsPlaying(nextState);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
    romanticAudio.setVolume(val);
  };

  const toggleMute = () => {
    if (isMuted) {
      romanticAudio.setVolume(volume || 0.5);
      setIsMuted(false);
    } else {
      romanticAudio.setVolume(0);
      setIsMuted(true);
    }
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      romanticAudio.setCustomAudioUrl(url);
      setCustomTrackName(file.name.replace(/\.[^/.]+$/, ''));
      romanticAudio.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {/* Expanded Controls Panel */}
      {showPanel && (
        <div className="w-72 sm:w-80 rounded-3xl bg-slate-900/95 border border-rose-500/30 p-4 shadow-2xl backdrop-blur-xl text-slate-100 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Disc className={`w-5 h-5 text-rose-400 ${isPlaying ? 'animate-spin' : ''}`} />
              <span className="text-xs font-bold text-rose-100 uppercase tracking-wider">
                Music & Audio
              </span>
            </div>
            <button
              onClick={() => setShowPanel(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Minimize
            </button>
          </div>

          <div className="my-3">
            <p className="text-xs font-medium text-rose-200 truncate">{customTrackName}</p>
            <p className="text-[11px] text-slate-400">
              {isPlaying ? 'Playing Romantic Melody' : 'Paused'}
            </p>
          </div>

          {/* Equalizer Visual Bars */}
          {isPlaying && (
            <div className="flex items-center justify-center gap-1.5 my-3 h-5">
              {[0.4, 0.9, 0.6, 1, 0.5, 0.8, 0.3, 0.7].map((h, i) => (
                <div
                  key={i}
                  className="w-1 bg-gradient-to-t from-rose-500 to-pink-400 rounded-full animate-pulse"
                  style={{
                    height: `${h * 100}%`,
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: '0.6s'
                  }}
                />
              ))}
            </div>
          )}

          {/* Volume Control */}
          <div className="flex items-center gap-2 my-2">
            <button onClick={toggleMute} className="text-slate-400 hover:text-rose-400">
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-slate-300" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="flex-1 accent-rose-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <span className="text-[10px] text-slate-400 w-7 text-right">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>

          {/* Upload Own MP3 Button */}
          <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => audioFileInputRef.current?.click()}
              className="flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-xl border border-rose-500/30 w-full justify-center transition-all"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Custom Song (.mp3)</span>
            </button>
            <input
              type="file"
              ref={audioFileInputRef}
              onChange={handleCustomAudioUpload}
              accept="audio/*"
              className="hidden"
            />
          </div>
        </div>
      )}

      {/* Floating Pill Toggle Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowPanel(!showPanel)}
          className="px-3.5 py-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-rose-500/40 text-rose-200 text-xs font-medium shadow-2xl backdrop-blur-xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
        >
          <Disc className={`w-4 h-4 text-rose-400 ${isPlaying ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">
            {isPlaying ? 'Music Playing' : 'Background Music'}
          </span>
        </button>

        <button
          onClick={togglePlay}
          className={`p-3 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center ${
            isPlaying
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-rose-500/50 ring-2 ring-rose-400/50'
              : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
          }`}
          title={isPlaying ? 'Pause Music' : 'Play Romantic Music'}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
        </button>
      </div>
    </div>
  );
};
