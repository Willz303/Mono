
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameStatus, GameState, Difficulty, Theme } from './types';
import { WORD_LISTS, DIFFICULTY_CONFIG, CLUTCH_THRESHOLD, THEME_CONFIG } from './constants';
import GameCanvas from './components/GameCanvas';
import Overlay from './components/Overlay';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    score: 0,
    highScore: parseInt(localStorage.getItem('mono_high_score') || '0'),
    combo: 0,
    maxCombo: 0,
    status: GameStatus.IDLE,
    difficulty: Difficulty.MEDIUM,
    theme: (localStorage.getItem('mono_theme') as Theme) || Theme.MONO,
    currentWord: '',
    typed: '',
    timeLeft: DIFFICULTY_CONFIG[Difficulty.MEDIUM].initialTime,
    maxTime: DIFFICULTY_CONFIG[Difficulty.MEDIUM].initialTime,
    isPerfect: true,
    level: 1,
    totalWordsTyped: 0,
    lastKeys: []
  });

  const timerRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const getRandomWord = useCallback((level: number, difficulty: Difficulty) => {
    let pool = WORD_LISTS.NOVICE;
    const effectiveLevel = difficulty === Difficulty.HARD ? level + 10 : level;

    if (effectiveLevel >= 15) pool = [...WORD_LISTS.EXPERT, ...WORD_LISTS.TITAN];
    else if (effectiveLevel >= 10) pool = [...WORD_LISTS.ADEPT, ...WORD_LISTS.EXPERT];
    else if (effectiveLevel >= 5) pool = [...WORD_LISTS.NOVICE, ...WORD_LISTS.ADEPT];
    
    return pool[Math.floor(Math.random() * pool.length)];
  }, []);

  const startGame = useCallback((difficulty: Difficulty = state.difficulty) => {
    const config = DIFFICULTY_CONFIG[difficulty];
    const firstWord = getRandomWord(1, difficulty);
    setState(prev => ({
      ...prev,
      score: 0,
      combo: 0,
      maxCombo: 0,
      status: GameStatus.PLAYING,
      difficulty,
      currentWord: firstWord,
      typed: '',
      timeLeft: config.initialTime,
      maxTime: config.initialTime,
      isPerfect: true,
      level: 1,
      totalWordsTyped: 0,
      lastKeys: []
    }));
    lastTimeRef.current = performance.now();
  }, [getRandomWord, state.difficulty]);

  const setTheme = useCallback((theme: Theme) => {
    localStorage.setItem('mono_theme', theme);
    setState(prev => ({ ...prev, theme }));
  }, []);

  const resetToHome = useCallback(() => {
    setState(prev => ({ ...prev, status: GameStatus.IDLE }));
  }, []);

  const gameOver = useCallback(() => {
    setState(prev => {
      const isNewHigh = prev.score > prev.highScore;
      if (isNewHigh) {
        localStorage.setItem('mono_high_score', prev.score.toString());
      }
      return {
        ...prev,
        status: GameStatus.GAMEOVER,
        highScore: isNewHigh ? prev.score : prev.highScore
      };
    });
    if (timerRef.current) cancelAnimationFrame(timerRef.current);
  }, []);

  // Main Game Loop
  useEffect(() => {
    if (state.status !== GameStatus.PLAYING) return;

    const loop = (time: number) => {
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      const isClutch = state.timeLeft / state.maxTime < CLUTCH_THRESHOLD;
      const timeScale = isClutch ? 0.4 : 1.0; 
      const actualDelta = delta * timeScale;

      setState(prev => {
        const nextTime = Math.max(0, prev.timeLeft - actualDelta);
        if (nextTime <= 0) {
          gameOver();
          return prev;
        }
        return { ...prev, timeLeft: nextTime };
      });

      timerRef.current = requestAnimationFrame(loop);
    };

    timerRef.current = requestAnimationFrame(loop);
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [state.status, state.timeLeft, state.maxTime, gameOver]);

  // Keyboard Input Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.status !== GameStatus.PLAYING) {
        if (e.key === 'Enter') {
          startGame(state.difficulty);
        }
        return;
      }

      const char = e.key;
      if (char.length !== 1) return;

      setState(prev => {
        const expectedChar = prev.currentWord[prev.typed.length];
        const nextLastKeys = [...prev.lastKeys, char].slice(-5);
        
        if (char.toLowerCase() === expectedChar.toLowerCase()) {
          const nextTyped = prev.typed + char;
          
          if (nextTyped.length === prev.currentWord.length) {
            const config = DIFFICULTY_CONFIG[prev.difficulty];
            const nextLevel = Math.floor(prev.totalWordsTyped / 5) + 1;
            const newWord = getRandomWord(nextLevel, prev.difficulty);
            
            const comboBonus = prev.combo * 10;
            const perfectBonus = prev.isPerfect ? 100 : 0;
            const baseWordScore = prev.currentWord.length * 50;
            
            const decayFactor = Math.max(0.4, 1 - (prev.totalWordsTyped * config.decayRate));
            const timeReward = config.timeRewardBase * decayFactor;
            const newMaxTime = Math.max(config.minTime, prev.maxTime * config.timeDecay);

            return {
              ...prev,
              score: prev.score + baseWordScore + comboBonus + perfectBonus,
              combo: prev.isPerfect ? prev.combo + 1 : 0,
              maxCombo: Math.max(prev.maxCombo, prev.isPerfect ? prev.combo + 1 : 0),
              currentWord: newWord,
              typed: '',
              isPerfect: true,
              timeLeft: Math.min(newMaxTime, prev.timeLeft + timeReward),
              maxTime: newMaxTime,
              totalWordsTyped: prev.totalWordsTyped + 1,
              level: nextLevel,
              lastKeys: nextLastKeys
            };
          }

          return { ...prev, typed: nextTyped, lastKeys: nextLastKeys };
        } else {
          return {
            ...prev,
            isPerfect: false,
            combo: 0,
            lastKeys: nextLastKeys
          };
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.status, state.currentWord, state.typed, state.difficulty, getRandomWord, startGame]);

  const activeThemeCfg = THEME_CONFIG[state.theme];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 transition-colors duration-700">
      <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${activeThemeCfg.bg} -z-10 transition-all duration-700`} />
      
      <GameCanvas state={state} />
      <Overlay state={state} onStart={startGame} onBackToHome={resetToHome} onSetTheme={setTheme} />

      <div className={`mt-12 ${activeThemeCfg.ui} text-[10px] font-mono uppercase tracking-[0.4em] flex gap-12 font-bold transition-colors duration-500`}>
        <div>MODALITY: {state.difficulty}</div>
        <div>LVL {state.level}</div>
        <div>ENTER: RESTART</div>
      </div>
    </div>
  );
};

export default App;
