export interface LetterConfig {
  recipientName: string;
  senderName: string;
  greetingEmoji: string;
  lines: string[];
  signoff: string;
  fontChoice: 'handwriting' | 'casual' | 'serif' | 'modern';
  typeSpeed: number; // in ms per char
}

export interface TimerConfig {
  startDate: string; // YYYY-MM-DDTHH:mm:ss
  mode: 'since_met' | 'countdown_birthday';
  title: string;
  subtitle: string;
}

export interface PhotoItem {
  id: string;
  url: string;
  caption: string;
  date?: string;
  location?: string;
  rotation?: number; // deg
  sticker?: string;
  filter?: 'none' | 'romantic' | 'vintage' | 'warm' | 'bw' | 'dreamy';
  isLiked?: boolean;
}

export type ThemeId = 'twilight' | 'midnight-romance' | 'cherry-blossom' | 'starlight' | 'warm-sunset';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  bgGradient: string;
  accentColor: string;
  primaryLight: string;
  canvasBg: string;
}

export interface SurpriseBalloon {
  id: string;
  x: number;
  y: number;
  color: string;
  emoji: string;
  message: string;
  popped: boolean;
}
