"use client";

import React from "react";
import { useMemoryGame } from "../hooks/useMemoryGame";
import { Board } from "../components/Board";
import { GameStats } from "../components/GameStats";
import { WinModal } from "../components/WinModal";
import { Sparkles, HelpCircle } from "lucide-react";

export default function Home() {
  const {
    cards,
    moves,
    seconds,
    isWon,
    isPlaying,
    isResetting,
    flipCard,
    resetGame,
  } = useMemoryGame();

  // Cards are interactive unless a mismatch timeout is running
  // A mismatch timeout is running when 2 cards are flipped and not matched
  const isBoardDisabled = cards.filter((c) => c.isFlipped && !c.isMatched).length >= 2 || isResetting;

  return (
    <main className="relative min-h-screen w-full bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 flex flex-col justify-between py-8 px-4 overflow-hidden select-none">
      {/* Floating Glassmorphic Background Blobs */}
      <div className="absolute top-1/4 left-[-10%] w-72 h-72 rounded-full bg-pink-300/30 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-80 h-80 rounded-full bg-blue-300/25 blur-3xl animate-float-slower pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-60 h-60 rounded-full bg-yellow-200/20 blur-3xl animate-float-slowest pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col flex-grow justify-center items-center">
        
        {/* Game Title & Header */}
        <header className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/60 border border-purple-200/50 text-purple-600 text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
            <Sparkles size={12} className="animate-pulse" />
            <span>Classic Memory Match</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 drop-shadow-sm leading-tight">
            Zoo Match! 🐾
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-2 max-w-sm mx-auto">
            Match the animal buddies! Flip any card to start the timer.
          </p>
        </header>

        {/* Stats Panel */}
        <GameStats
          moves={moves}
          seconds={seconds}
          onReset={resetGame}
        />

        {/* Game Board */}
        <div className={`w-full transition-opacity duration-300 ${isResetting ? "opacity-40 scale-[0.98]" : "opacity-100 scale-100"}`}>
          <Board
            cards={cards}
            onCardClick={flipCard}
            disabled={isBoardDisabled}
          />
        </div>

        {/* Game Instructions Quick Hint */}
        <footer className="mt-6 flex items-center gap-1.5 text-xs text-slate-400 font-semibold bg-white/25 px-3 py-1.5 rounded-full border border-white/40 shadow-sm pointer-events-none">
          <HelpCircle size={13} />
          <span>Match 8 pairs to win! Rapid clicking protection is active.</span>
        </footer>
      </div>

      {/* Footer Info */}
      <div className="relative z-10 w-full text-center text-[11px] font-bold text-slate-400 mt-8">
        Designed with 💜 for pair learning
      </div>

      {/* Win Modal Overlay */}
      <WinModal
        isOpen={isWon}
        moves={moves}
        seconds={seconds}
        onPlayAgain={resetGame}
      />
    </main>
  );
}
