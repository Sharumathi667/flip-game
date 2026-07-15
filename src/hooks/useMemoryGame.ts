import { useState, useEffect, useRef, useCallback } from "react";
import { generateMemoryCards, CardState } from "../utils/animals";

export interface UseMemoryGameReturn {
  cards: CardState[];
  moves: number;
  seconds: number;
  isWon: boolean;
  isPlaying: boolean;
  isResetting: boolean;
  flipCard: (index: number) => void;
  resetGame: () => void;
}

export function useMemoryGame(): UseMemoryGameReturn {
  const [cards, setCards] = useState<CardState[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize cards on mount
  useEffect(() => {
    setCards(generateMemoryCards());
  }, []);

  // Timer Effect
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    if (isPlaying && !isWon) {
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, isWon]);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Reset the game
  const resetGame = useCallback(() => {
    // Clear any active mismatch timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Trigger visual shuffle animation by setting isResetting temporarily
    setIsResetting(true);
    setFlippedIndices([]);
    setMoves(0);
    setSeconds(0);
    setIsPlaying(false);
    setIsWon(false);

    // Reshuffle cards after a tiny delay for visual appeal
    setTimeout(() => {
      setCards(generateMemoryCards());
      setIsResetting(false);
    }, 300);
  }, []);

  // Flip card handler
  const flipCard = useCallback(
    (index: number) => {
      // 1. Ignore if game already won
      if (isWon) return;

      // 2. Prevent clicking already flipped, matched cards, or when 2 cards are already flipped (waiting for mismatch timeout)
      if (
        cards[index].isFlipped ||
        cards[index].isMatched ||
        flippedIndices.length >= 2
      ) {
        return;
      }

      // Start the timer on the very first card flip of the session
      if (!isPlaying && moves === 0 && flippedIndices.length === 0) {
        setIsPlaying(true);
      }

      // Update the card flipped status
      const updatedCards = [...cards];
      updatedCards[index] = { ...updatedCards[index], isFlipped: true };
      setCards(updatedCards);

      const nextFlipped = [...flippedIndices, index];
      setFlippedIndices(nextFlipped);

      // If we now have 2 cards flipped, check for a match
      if (nextFlipped.length === 2) {
        const [firstIndex, secondIndex] = nextFlipped;
        const firstCard = updatedCards[firstIndex];
        const secondCard = updatedCards[secondIndex];

        // Increment moves (one move = one pair flipped)
        setMoves((prev) => prev + 1);

        if (firstCard.pairId === secondCard.pairId) {
          // It's a MATCH!
          // Set matched flag on both cards
          setTimeout(() => {
            setCards((prevCards) => {
              const matches = [...prevCards];
              matches[firstIndex] = { ...matches[firstIndex], isMatched: true };
              matches[secondIndex] = { ...matches[secondIndex], isMatched: true };

              // Check if all cards are matched
              const allMatched = matches.every((card) => card.isMatched);
              if (allMatched) {
                setIsWon(true);
                setIsPlaying(false);
              }
              return matches;
            });
            setFlippedIndices([]);
          }, 300); // Small delay to let the second flip animation finish first
        } else {
          // MISMATCH!
          // Wait 1000ms, then flip both cards back down
          timeoutRef.current = setTimeout(() => {
            setCards((prevCards) => {
              const flippedBack = [...prevCards];
              flippedBack[firstIndex] = { ...flippedBack[firstIndex], isFlipped: false };
              flippedBack[secondIndex] = { ...flippedBack[secondIndex], isFlipped: false };
              return flippedBack;
            });
            setFlippedIndices([]);
            timeoutRef.current = null;
          }, 1000);
        }
      }
    },
    [cards, flippedIndices, isPlaying, isWon, moves]
  );

  return {
    cards,
    moves,
    seconds,
    isWon,
    isPlaying,
    isResetting,
    flipCard,
    resetGame,
  };
}
