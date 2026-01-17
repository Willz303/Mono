
export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER'
}

export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export enum Theme {
  MONO = 'MONO',
  CYBERPUNK = 'CYBERPUNK',
  INK = 'INK',
  GOLD = 'GOLD'
}

export interface GameState {
  score: number;
  highScore: number;
  combo: number;
  maxCombo: number;
  status: GameStatus;
  difficulty: Difficulty;
  theme: Theme;
  currentWord: string;
  typed: string;
  timeLeft: number;
  maxTime: number;
  isPerfect: boolean;
  level: number;
  totalWordsTyped: number;
  lastKeys: string[];
}

export interface WordPack {
  id: string;
  name: string;
  words: string[];
  minScore: number;
}
