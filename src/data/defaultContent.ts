import { LetterConfig, PhotoItem, ThemeConfig, TimerConfig } from '../types';

export const DEFAULT_LETTER: LetterConfig = {
  recipientName: 'My Sweetheart',
  senderName: 'Yours Forever ❤️',
  greetingEmoji: '💞',
  lines: [
    'Hey you 💞',
    'Happy Birthday to the most special person in my universe! 🎈🎂',
    'May God bless you with endless smiles and peace 🍀✨',
    'And give you all the love & happiness you truly deserve 💕',
    "Just saying... you're the prettiest and sweetest blessing ❤️",
    'Sending endless warm hugs, forehead kisses and good vibes ✨😘',
    'Hope your day is as magical, lovely and bright as you are! 💖🎉'
  ],
  signoff: 'Forever by your side with all my love ❤️',
  fontChoice: 'handwriting',
  typeSpeed: 45
};

export const LETTER_TEMPLATES: { name: string; description: string; letter: LetterConfig }[] = [
  {
    name: '🎂 Romantic Birthday Wish',
    description: 'Sweet, emotional & charming birthday wishes for your love',
    letter: DEFAULT_LETTER
  },
  {
    name: '💫 Soulmate & Forever Love',
    description: 'Deep heartfelt message expressing pure love and gratitude',
    letter: {
      recipientName: 'My Beloved',
      senderName: 'With all my heart ❤️',
      greetingEmoji: '🌹',
      lines: [
        'To the one who makes my world brighter every day 🌟',
        'Meeting you was fate, loving you is a dream come true 💕',
        'Every smile of yours is my favorite moment ✨',
        'Thank you for bringing so much warmth and peace into my life ❤️',
        'I promise to love, protect, and cherish you through every season 🌸',
        'Happy Birthday, my heartbeat! 🎂💖'
      ],
      signoff: 'Always yours, today and forever 💫',
      fontChoice: 'handwriting',
      typeSpeed: 45
    }
  },
  {
    name: '🥰 Cute & Playful Hindi/English Mix',
    description: 'Pyara sa sweet and fun birthday wish',
    letter: {
      recipientName: 'Mera Pyara Baccha',
      senderName: 'Aapka Special Someone 🧸',
      greetingEmoji: '🥰',
      lines: [
        'Suno ji... Happy Birthday to you! 🎈✨',
        'Aap hamesha aise hi muskurate raho 🌸',
        'Bhagwan kare aapki saari wishes poori ho jaayein 🍀💫',
        'Aap meri life ka sabse pyara hissa ho 💕',
        'Ek sweet sa cake khao aur party karo 🎂🥳',
        'Sending you lots of love and sweet kisses! ❤️😘'
      ],
      signoff: 'Love you to the moon and back ❤️🌙',
      fontChoice: 'casual',
      typeSpeed: 45
    }
  },
  {
    name: '✨ 1st Anniversary / Special Milestone',
    description: 'Celebrating days spent together and dreaming of the future',
    letter: {
      recipientName: 'My Dearest',
      senderName: 'Your Love 💕',
      greetingEmoji: '🥂',
      lines: [
        'Looking back at every moment we shared together ✨',
        'Every laugh, every conversation, every little memory is golden 💫',
        'Time flies so fast when I am with you 🕊️',
        'Here is to celebrating another milestone of our beautiful bond 💖',
        'May our love continue to grow like a blooming garden 🌸🌹'
      ],
      signoff: 'Happy Celebration Day! 🎈🥂',
      fontChoice: 'serif',
      typeSpeed: 45
    }
  }
];

export const DEFAULT_TIMER: TimerConfig = {
  startDate: new Date(Date.now() - 577 * 24 * 60 * 60 * 1000).toISOString(),
  mode: 'since_met',
  title: 'Days of Loving You',
  subtitle: 'Every second with you is a treasure'
};

export const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: 'p1',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop',
    caption: 'Our First Sunset Coffee Date ☕🌅',
    date: '14 Feb 2024',
    location: 'Hilltop Cafe',
    rotation: -2,
    sticker: '💖',
    filter: 'romantic',
    isLiked: true
  },
  {
    id: 'p2',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop',
    caption: 'Birthday Party & Balloon Joy 🎈🎂',
    date: 'Happy Moments',
    location: 'Celebration Night',
    rotation: 3,
    sticker: '🎂',
    filter: 'warm',
    isLiked: true
  },
  {
    id: 'p3',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
    caption: 'Holding Hands Under the Starlight 💫✨',
    date: 'Midnight Walk',
    location: 'By the Lake',
    rotation: -3,
    sticker: '✨',
    filter: 'dreamy',
    isLiked: true
  },
  {
    id: 'p4',
    url: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=800&auto=format&fit=crop',
    caption: 'That Unforgettable Smile of Yours 🌸😍',
    date: 'Golden Hour',
    location: 'Garden Park',
    rotation: 1,
    sticker: '🌹',
    filter: 'romantic',
    isLiked: true
  },
  {
    id: 'p5',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
    caption: 'Confetti & Celebrations Everywhere 🎉🥂',
    date: 'Special Night',
    location: 'Rooftop Lights',
    rotation: -2,
    sticker: '🎉',
    filter: 'warm',
    isLiked: false
  },
  {
    id: 'p6',
    url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop',
    caption: 'Laughing together till our cheeks hurt 🧸❤️',
    date: 'Sweet Memories',
    location: 'Everywhere With You',
    rotation: 2,
    sticker: '💌',
    filter: 'vintage',
    isLiked: true
  }
];

export const PRESET_GALLERY_OPTIONS = [
  {
    name: 'Couples Stargazing',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
    tag: 'Night Sky'
  },
  {
    name: 'Birthday Cake & Candle Glow',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    tag: 'Birthday Cake'
  },
  {
    name: 'Romantic Sunset Walk',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop',
    tag: 'Sunset'
  },
  {
    name: 'Balloons & Party Confetti',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop',
    tag: 'Party'
  },
  {
    name: 'Cherry Blossom Bloom',
    url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=800&auto=format&fit=crop',
    tag: 'Flowers'
  },
  {
    name: 'Fairylights & Gifts',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
    tag: 'Lights'
  },
  {
    name: 'Rose Bouquet Heart',
    url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800&auto=format&fit=crop',
    tag: 'Roses'
  },
  {
    name: 'Sweet Hug & Laughter',
    url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop',
    tag: 'Love'
  }
];

export const THEMES: ThemeConfig[] = [
  {
    id: 'twilight',
    name: 'Twilight Celebration',
    bgGradient: 'from-slate-950 via-indigo-950 to-slate-900',
    accentColor: '#f43f5e',
    primaryLight: '#fda4af',
    canvasBg: '#080c1c'
  },
  {
    id: 'midnight-romance',
    name: 'Midnight Velvet',
    bgGradient: 'from-slate-950 via-purple-950 to-pink-950',
    accentColor: '#ec4899',
    primaryLight: '#f472b6',
    canvasBg: '#0f051d'
  },
  {
    id: 'cherry-blossom',
    name: 'Sakura Garden',
    bgGradient: 'from-zinc-950 via-rose-950 to-slate-950',
    accentColor: '#fb7185',
    primaryLight: '#ffe4e6',
    canvasBg: '#130810'
  },
  {
    id: 'starlight',
    name: 'Starlight Galaxy',
    bgGradient: 'from-slate-950 via-blue-950 to-cyan-950',
    accentColor: '#38bdf8',
    primaryLight: '#bae6fd',
    canvasBg: '#040d1a'
  },
  {
    id: 'warm-sunset',
    name: 'Golden Sunset',
    bgGradient: 'from-stone-950 via-amber-950 to-rose-950',
    accentColor: '#fb923c',
    primaryLight: '#fed7aa',
    canvasBg: '#180a06'
  }
];
