/**
 * Web Audio API based Romantic Acoustic Guitar / Lofi melody synthesizer
 * Plays a warm, soothing romantic progression (like Canon in D / Romantic acoustic chords).
 */

class RomanticAudioPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private volume: number = 0.6;
  private currentStep: number = 0;
  private onStateChangeCallbacks: Set<(playing: boolean) => void> = new Set();

  // Romantic chord progression in G Major / E minor
  // Frequencies for soothing acoustic-like plucked notes
  private readonly melodyProgression = [
    // G major: G3, B3, D4, G4, B4, D5
    [196.00, 246.94, 293.66, 392.00, 493.88, 587.33],
    // D major: D3, A3, D4, F#4, A4, F#5
    [146.83, 220.00, 293.66, 369.99, 440.00, 739.99],
    // E minor: E3, B3, E4, G4, B4, E5
    [164.81, 246.94, 329.63, 392.00, 493.88, 659.25],
    // C major: C3, G3, C4, E4, G4, C5
    [130.81, 196.00, 261.63, 329.63, 392.00, 523.25],
    // G major / B: B2, G3, D4, G4, B4
    [123.47, 196.00, 293.66, 392.00, 493.88],
    // C major: C3, E3, G3, C4, E4, G4
    [130.81, 164.81, 196.00, 261.63, 329.63, 392.00],
    // D major: D3, F#3, A3, D4, F#4
    [146.83, 185.00, 220.00, 293.66, 369.99],
    // G major: G2, D3, G3, B3, D4, G4
    [98.00, 146.83, 196.00, 246.94, 293.66, 392.00]
  ];

  constructor() {
    // Lazy audio context init
  }

  public onStateChange(cb: (playing: boolean) => void) {
    this.onStateChangeCallbacks.add(cb);
    return () => {
      this.onStateChangeCallbacks.delete(cb);
    };
  }

  private notify() {
    this.onStateChangeCallbacks.forEach((cb) => cb(this.isPlaying));
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public setCustomAudioUrl(url: string) {
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (url) {
      this.customAudio = new Audio(url);
      this.customAudio.loop = true;
      this.customAudio.volume = this.volume;
      if (this.isPlaying) {
        this.stopSynth();
        this.customAudio.play().catch(() => {});
      }
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playNote(freq: number, duration = 2.2, type: OscillatorType = 'triangle', pan = 0) {
    this.initCtx();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Warm acoustic guitar body filter
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(350, now + duration);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      // Natural pluck envelope
      const maxVol = this.volume * 0.18;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(maxVol, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(maxVol * 0.45, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      // Stereo panner if available
      if (this.ctx.createStereoPanner) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = pan;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(panner);
        panner.connect(this.ctx.destination);
      } else {
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
      }

      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Audio context policy guard
    }
  }

  private tickSynth = () => {
    if (!this.isPlaying) return;

    const chord = this.melodyProgression[this.currentStep % this.melodyProgression.length];
    
    // Play an arpeggiated fingerpicking pattern for this chord
    chord.forEach((freq, idx) => {
      const delay = idx * 260; // ms
      const pan = (idx % 2 === 0 ? -0.3 : 0.3);
      window.setTimeout(() => {
        if (this.isPlaying) {
          this.playNote(freq, 2.6, idx === 0 ? 'sine' : 'triangle', pan);
        }
      }, delay);
    });

    this.currentStep++;
    const stepDuration = chord.length * 280 + 300;
    this.timer = window.setTimeout(this.tickSynth, stepDuration);
  };

  private startSynth() {
    this.initCtx();
    this.currentStep = 0;
    this.tickSynth();
  }

  private stopSynth() {
    if (this.timer) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  public play() {
    this.isPlaying = true;
    if (this.customAudio) {
      this.customAudio.play().catch(() => {
        this.startSynth();
      });
    } else {
      this.startSynth();
    }
    this.notify();
  }

  public stop() {
    this.isPlaying = false;
    this.stopSynth();
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.notify();
  }

  // Play chime for popping balloon or blowing candles
  public playChime(freq = 587.33) {
    this.initCtx();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.15);

      gain.gain.setValueAtTime(this.volume * 0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.8);
    } catch {}
  }
}

export const romanticAudio = new RomanticAudioPlayer();
