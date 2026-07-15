import React from "react";
import { Timer, RotateCcw, HelpCircle } from "lucide-react";

interface GameStatsProps {
  moves: number;
  seconds: number;
  onReset: () => void;
}

export const GameStats: React.FC<GameStatsProps> = ({ moves, seconds, onReset }) => {
  // Format seconds to MM:SS
  const formatTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full max-w-md mx-auto mb-4 px-2">
      <div className="flex items-center justify-between p-4 rounded-2xl glass-panel shadow-md text-slate-700">
        {/* Timer section */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-blue-100/80 text-blue-600">
            <Timer className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Time
            </span>
            <span className="text-lg font-extrabold font-mono text-slate-700 leading-none">
              {formatTime(seconds)}
            </span>
          </div>
        </div>

        {/* Moves section */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-pink-100/80 text-pink-600">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Moves
            </span>
            <span className="text-lg font-extrabold text-slate-700 leading-none">
              {moves}
            </span>
          </div>
        </div>

        {/* Reset button */}
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold text-purple-600 bg-purple-50 hover:bg-purple-100/80 active:scale-95 transition-all border border-purple-200/50 shadow-sm"
          title="Restart Game"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
