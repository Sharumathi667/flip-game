import React, { useEffect, useState } from "react";
import { Award, Timer, RefreshCw, Sparkles } from "lucide-react";

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  seconds: number;
  onPlayAgain: () => void;
}

const CONGRATS_MESSAGES = [
  "Absoloot-ly Paw-fect! 🐾",
  "You're Bear-y Good at this! 🐻",
  "Koala-ty Performance! 🐨",
  "Rarr-some Job! 🦁",
  "Simply Purr-fect! 🐱",
];

export const WinModal: React.FC<WinModalProps> = ({
  isOpen,
  moves,
  seconds,
  onPlayAgain,
}) => {
  const [congratsMsg, setCongratsMsg] = useState("");

  // Select a random message when the modal opens
  useEffect(() => {
    if (isOpen) {
      const randomIndex = Math.floor(Math.random() * CONGRATS_MESSAGES.length);
      setCongratsMsg(CONGRATS_MESSAGES[randomIndex]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Format seconds to MM:SS
  const formatTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-sm p-6 rounded-3xl glass-panel shadow-2xl border border-white/60 text-center flex flex-col items-center animate-scale-up">
        {/* Animated sparkles */}
        <div className="absolute -top-12 text-5xl animate-bounce">
          🏆
        </div>

        <div className="flex items-center gap-1 text-purple-600 font-extrabold text-sm uppercase tracking-widest mt-4 mb-2">
          <Sparkles size={14} className="animate-pulse" />
          <span>New Record!</span>
          <Sparkles size={14} className="animate-pulse" />
        </div>

        <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-tight mb-4">
          {congratsMsg}
        </h2>

        <p className="text-slate-500 text-sm mb-6 max-w-[240px]">
          You helped all the zoo animals find their buddies! Good job!
        </p>

        {/* Stats Summary Panel */}
        <div className="w-full grid grid-cols-2 gap-3 mb-6">
          {/* Time Stat */}
          <div className="flex flex-col items-center p-3 rounded-2xl bg-blue-50/50 border border-blue-100/50">
            <Timer className="w-5 h-5 text-blue-500 mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Total Time
            </span>
            <span className="text-lg font-black text-slate-700 font-mono">
              {formatTime(seconds)}
            </span>
          </div>

          {/* Moves Stat */}
          <div className="flex flex-col items-center p-3 rounded-2xl bg-pink-50/50 border border-pink-100/50">
            <Award className="w-5 h-5 text-pink-500 mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Total Moves
            </span>
            <span className="text-lg font-black text-slate-700">
              {moves}
            </span>
          </div>
        </div>

        {/* Play Again Button */}
        <button
          type="button"
          onClick={onPlayAgain}
          className="w-full py-3.5 px-6 rounded-2xl font-extrabold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 active:scale-95 transition-all shadow-md shadow-purple-200/50 hover:shadow-lg hover:shadow-purple-200 flex items-center justify-center gap-2 group"
        >
          <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
          <span>Play Again!</span>
        </button>
      </div>
    </div>
  );
};
