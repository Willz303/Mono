
import { Difficulty, Theme } from './types';

export const CLUTCH_THRESHOLD = 0.2; // 20% time left triggers slow-mo/visuals

export const DIFFICULTY_CONFIG = {
  [Difficulty.EASY]: {
    initialTime: 7000,
    minTime: 2000,
    timeRewardBase: 3000,
    decayRate: 0.01,
    timeDecay: 0.99
  },
  [Difficulty.MEDIUM]: {
    initialTime: 5000,
    minTime: 1500,
    timeRewardBase: 2000,
    decayRate: 0.02,
    timeDecay: 0.98
  },
  [Difficulty.HARD]: {
    initialTime: 3000,
    minTime: 1200,
    timeRewardBase: 1500,
    decayRate: 0.04,
    timeDecay: 0.96
  }
};

export const THEME_CONFIG = {
  [Theme.MONO]: {
    bg: 'from-zinc-50 via-white to-zinc-100',
    textUntyped: 'text-zinc-200',
    textTyped: 'text-zinc-900',
    textActiveGlow: 'shadow-blue-500/20',
    timer: 'bg-blue-600',
    clutch: 'bg-rose-500',
    ui: 'text-zinc-400'
  },
  [Theme.CYBERPUNK]: {
    bg: 'from-zinc-950 via-black to-fuchsia-950/20',
    textUntyped: 'text-zinc-800',
    textTyped: 'text-cyan-400',
    textActiveGlow: 'shadow-cyan-400/50',
    timer: 'bg-fuchsia-500',
    clutch: 'bg-yellow-400',
    ui: 'text-fuchsia-500/50'
  },
  [Theme.INK]: {
    bg: 'from-[#fdf6e3] via-[#eee8d5] to-[#fdf6e3]',
    textUntyped: 'text-zinc-300',
    textTyped: 'text-zinc-900',
    textActiveGlow: 'shadow-black/10',
    timer: 'bg-zinc-800',
    clutch: 'bg-orange-700',
    ui: 'text-zinc-500'
  },
  [Theme.GOLD]: {
    bg: 'from-zinc-900 via-black to-zinc-900',
    textUntyped: 'text-zinc-800',
    textTyped: 'text-yellow-500',
    textActiveGlow: 'shadow-yellow-500/30',
    timer: 'bg-yellow-600',
    clutch: 'bg-white',
    ui: 'text-zinc-600'
  }
};

export const WORD_LISTS = {
  NOVICE: ["cat", "dog", "run", "fast", "jump", "blue", "type", "key", "web", "sun", "moon", "star", "fire", "wind"],
  ADEPT: ["swift", "blaze", "glimmer", "phantom", "echo", "vertex", "logic", "coding", "active", "speedy", "master"],
  EXPERT: ["velocity", "rhythmic", "accuracy", "addictive", "terminal", "algorithm", "bandwidth", "cybernetic", "frequency"],
  TITAN: ["extraordinary", "phenomenal", "synchronized", "juxtaposition", "architectural", "quantifiable"]
};

export const SFX = {
  CORRECT: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
  ERROR: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  FINISH: 'https://assets.mixkit.co/active_storage/sfx/2014/2014-preview.mp3',
  HEARTBEAT: 'https://assets.mixkit.co/active_storage/sfx/1310/1310-preview.mp3'
};
