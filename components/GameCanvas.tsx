
import React from 'react';
import { GameState, GameStatus } from '../types';
import { CLUTCH_THRESHOLD, THEME_CONFIG } from '../constants';

interface GameCanvasProps {
  state: GameState;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ state }) => {
  const { currentWord, typed, timeLeft, maxTime, status, isPerfect, lastKeys, theme } = state;
  const isClutch = timeLeft / maxTime < CLUTCH_THRESHOLD;
  const progress = (timeLeft / maxTime) * 100;
  const themeCfg = THEME_CONFIG[theme];

  if (status === GameStatus.IDLE) return null;

  return (
    <div className="w-full max-w-2xl flex flex-col items-center relative">
      
      {/* Combo Flash */}
      {state.combo > 5 && (
        <div className={`absolute -top-16 ${themeCfg.textTyped} font-black text-2xl animate-bounce tracking-tighter`}>
          {state.combo}X STREAK
        </div>
      )}

      {/* Timer Bar */}
      <div className="w-full h-2 bg-black/5 rounded-full mb-16 overflow-hidden">
        <div 
          className={`h-full transition-all duration-75 ${isClutch ? themeCfg.clutch : themeCfg.timer} shadow-lg`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Word Rendering */}
      <div className={`text-9xl font-black font-mono-custom flex tracking-tight ${!isPerfect ? 'shake' : ''}`}>
        {currentWord.split('').map((char, i) => {
          let color = themeCfg.textUntyped;
          let glow = '';

          if (i < typed.length) {
            color = themeCfg.textTyped;
            glow = 'glow-text';
          } else if (i === typed.length && !isPerfect) {
            color = 'text-rose-500';
          }

          return (
            <span key={i} className={`transition-all duration-150 ${color} ${glow}`}>
              {char}
            </span>
          );
        })}
      </div>

      {/* Input History Indicator */}
      <div className="mt-8 flex gap-2 h-6 items-center">
        {lastKeys.map((key, i) => {
          const opacity = (i + 1) / lastKeys.length;
          return (
            <span 
              key={i} 
              className={`text-xs font-mono font-bold ${themeCfg.textUntyped} uppercase tracking-tighter px-1.5 py-0.5 rounded bg-black/5`}
              style={{ opacity }}
            >
              {key === ' ' ? 'SPC' : key}
            </span>
          );
        })}
      </div>

      {/* Sub-feedback */}
      <div className={`mt-6 ${themeCfg.ui} font-mono tracking-widest uppercase text-[10px] font-bold opacity-70`}>
        {state.isPerfect ? (
          <span>Flow State Active</span>
        ) : (
          <span className="text-rose-600/70">Precision Error</span>
        )}
      </div>

      {/* Clutch Visual Overlay */}
      {isClutch && status === GameStatus.PLAYING && (
        <div className="fixed inset-0 pointer-events-none ring-[100px] ring-black/5 animate-pulse transition-opacity duration-1000" />
      )}
    </div>
  );
};

export default GameCanvas;
