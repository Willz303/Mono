
import React from 'react';
import { GameState, GameStatus, Difficulty, Theme } from '../types';
import { THEME_CONFIG } from '../constants';

interface OverlayProps {
  state: GameState;
  onStart: (difficulty: Difficulty) => void;
  onBackToHome: () => void;
  onSetTheme: (theme: Theme) => void;
}

const Overlay: React.FC<OverlayProps> = ({ state, onStart, onBackToHome, onSetTheme }) => {
  const { status, score, highScore, maxCombo, difficulty, theme } = state;
  const themeCfg = THEME_CONFIG[theme];

  if (status === GameStatus.PLAYING) {
    return (
      <div className="absolute top-8 left-8 flex flex-col items-start font-mono">
        <div className={`${themeCfg.ui} text-[10px] uppercase tracking-[0.3em] mb-1 opacity-80 font-bold`}>Score</div>
        <div className={`text-4xl font-black tracking-tighter ${themeCfg.textTyped}`}>{score.toLocaleString()}</div>
        <div className={`${themeCfg.ui} text-[10px] uppercase tracking-[0.3em] mt-6 mb-1 opacity-80 font-bold`}>Best</div>
        <div className={`text-xl font-bold ${themeCfg.textUntyped}`}>{highScore.toLocaleString()}</div>
      </div>
    );
  }

  const isDarkTheme = theme === Theme.CYBERPUNK || theme === Theme.GOLD;

  return (
    <div className={`fixed inset-0 flex items-center justify-center ${isDarkTheme ? 'bg-black/80' : 'bg-white/80'} backdrop-blur-xl z-50 transition-colors duration-700`}>
      <div className={`text-center max-w-xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ${isDarkTheme ? 'text-white' : 'text-zinc-900'}`}>
        
        {status === GameStatus.IDLE && (
          <>
            <h1 className="text-9xl font-black tracking-tighter mb-4 italic">MONO</h1>
            <p className={`mb-12 uppercase font-mono text-[10px] tracking-[0.8em] font-bold ${isDarkTheme ? 'text-zinc-500' : 'text-zinc-400'}`}>
              Processor Modality: Active
            </p>
            
            <div className="flex flex-col gap-3 w-full max-w-xs mx-auto mb-10">
              <button 
                onClick={() => onStart(Difficulty.EASY)}
                className={`group relative px-8 py-4 border-2 ${isDarkTheme ? 'border-zinc-800' : 'border-zinc-100'} hover:border-blue-500 transition-all rounded-xl flex justify-between items-center bg-transparent`}
              >
                <span className="font-black uppercase tracking-[0.1em] text-sm">Easy</span>
                <span className="text-[9px] font-mono opacity-50">Stability</span>
              </button>
              <button 
                onClick={() => onStart(Difficulty.MEDIUM)}
                className="group relative px-8 py-5 bg-blue-600 text-white font-black uppercase tracking-[0.3em] hover:bg-blue-700 transition-all rounded-xl flex justify-between items-center shadow-lg shadow-blue-500/20"
              >
                <span className="text-sm">Medium</span>
                <span className="text-[9px] font-mono opacity-60">Standard</span>
              </button>
              <button 
                onClick={() => onStart(Difficulty.HARD)}
                className={`group relative px-8 py-4 border-2 ${isDarkTheme ? 'border-zinc-800' : 'border-zinc-100'} hover:border-rose-500 transition-all rounded-xl flex justify-between items-center bg-transparent`}
              >
                <span className="font-black uppercase tracking-[0.1em] text-sm group-hover:text-rose-600">Hard</span>
                <span className="text-[9px] font-mono opacity-50 group-hover:text-rose-500">Velocity</span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <div className={`text-[9px] font-mono uppercase tracking-[0.3em] mb-2 ${isDarkTheme ? 'text-zinc-600' : 'text-zinc-400'}`}>Visual Style</div>
              <div className="flex justify-center gap-2">
                {[Theme.MONO, Theme.CYBERPUNK, Theme.INK, Theme.GOLD].map(t => (
                  <button
                    key={t}
                    onClick={() => onSetTheme(t)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border-2
                      ${theme === t 
                        ? 'bg-zinc-900 text-white border-zinc-900' 
                        : isDarkTheme ? 'border-zinc-800 text-zinc-600 hover:border-zinc-700' : 'border-zinc-100 text-zinc-400 hover:border-zinc-300'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {status === GameStatus.GAMEOVER && (
          <>
            <div className={`${isDarkTheme ? 'text-zinc-600' : 'text-zinc-400'} font-mono tracking-[0.4em] uppercase mb-4 text-[10px] font-bold`}>Session Conclusion</div>
            <h1 className="text-9xl font-black tracking-tighter mb-4">{score.toLocaleString()}</h1>
            <div className={`${isDarkTheme ? 'text-zinc-500' : 'text-zinc-400'} font-mono text-[10px] uppercase mb-12 tracking-widest flex justify-center gap-8 font-bold`}>
              <span className="text-blue-600">Combo {maxCombo}</span>
              <span className="opacity-10">/</span>
              <span>Mode {difficulty}</span>
            </div>

            <p className={`${isDarkTheme ? 'text-zinc-400' : 'text-zinc-500'} mb-12 italic text-lg font-medium`}>
              "One more run for the record?"
            </p>

            <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
              <button 
                onClick={() => onStart(difficulty)}
                className="w-full py-5 bg-blue-600 text-white font-black uppercase tracking-[0.4em] hover:bg-blue-700 transition-all rounded-xl shadow-xl shadow-blue-500/20 text-sm"
              >
                Rapid Restart
              </button>
              
              <button 
                onClick={onBackToHome}
                className={`w-full py-4 border-2 ${isDarkTheme ? 'border-zinc-800 hover:border-zinc-600' : 'border-zinc-100 hover:border-zinc-300'} text-zinc-500 font-bold uppercase tracking-[0.2em] transition-all rounded-xl text-[10px]`}
              >
                Menu
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Overlay;
