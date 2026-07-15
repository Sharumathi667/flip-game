import React from "react";
import { CardState } from "../utils/animals";
import { PawPrint, CheckCircle2 } from "lucide-react";

interface CardProps {
  card: CardState;
  onClick: () => void;
  disabled: boolean;
}

export const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const { isFlipped, isMatched, emoji, label, colorClass } = card;

  // Determine if card is currently showing its face
  const showFace = isFlipped || isMatched;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || showFace}
      className={`relative w-full aspect-square perspective-1000 group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 rounded-2xl transition-transform duration-200 ${
        !showFace && !disabled ? "hover:scale-[1.03] active:scale-[0.98]" : ""
      }`}
      aria-label={showFace ? `${label} flipped` : "Hidden card"}
    >
      <div
        className={`w-full h-full duration-500 transform-style-3d relative rounded-2xl shadow-sm ${
          showFace ? "rotate-y-180" : ""
        } ${isMatched ? "animate-card-success shadow-purple-100" : ""}`}
      >
        {/* CARD FRONT (Animal Face - Flipped Up) */}
        <div
          className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 flex flex-col items-center justify-center p-3 select-none ${colorClass}`}
        >
          {/* Matched badge */}
          {isMatched && (
            <div className="absolute top-2 right-2 text-emerald-500 animate-bounce">
              <CheckCircle2 size={16} fill="currentColor" className="text-white" />
            </div>
          )}
          
          <span className="text-4xl md:text-5xl mb-1 transform group-hover:scale-110 transition-transform duration-300">
            {emoji}
          </span>
          <span className="text-xs md:text-sm font-bold tracking-wide uppercase opacity-75">
            {label}
          </span>
        </div>

        {/* CARD BACK (Pattern - Flipped Down) */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl glass-card-back flex items-center justify-center border-2 border-white/50 text-purple-400 hover:text-purple-500 transition-colors duration-300 group-hover:bg-white/60"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
            <PawPrint className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
          </div>
        </div>
      </div>
    </button>
  );
};
