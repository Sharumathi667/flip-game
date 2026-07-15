export interface AnimalTheme {
  id: string;
  emoji: string;
  label: string;
  colorClass: string; // Pastel colors for visual distinction
}

export const ANIMALS: AnimalTheme[] = [
  { id: "dog", emoji: "🐶", label: "Puppy", colorClass: "bg-rose-100/90 text-rose-600 border-rose-200" },
  { id: "cat", emoji: "🐱", label: "Kitty", colorClass: "bg-orange-100/90 text-orange-600 border-orange-200" },
  { id: "fox", emoji: "🦊", label: "Foxy", colorClass: "bg-amber-100/90 text-amber-700 border-amber-200" },
  { id: "bear", emoji: "🐻", label: "Beary", colorClass: "bg-emerald-100/90 text-emerald-700 border-emerald-200" },
  { id: "panda", emoji: "🐼", label: "Panda", colorClass: "bg-teal-100/90 text-teal-700 border-teal-200" },
  { id: "koala", emoji: "🐨", label: "Koala", colorClass: "bg-sky-100/90 text-sky-700 border-sky-200" },
  { id: "lion", emoji: "🦁", label: "Leo", colorClass: "bg-violet-100/90 text-violet-700 border-violet-200" },
  { id: "tiger", emoji: "🐯", label: "Tiggy", colorClass: "bg-fuchsia-100/90 text-fuchsia-700 border-fuchsia-200" },
];

export interface CardState {
  uniqueId: string; // Unique identifier for React key and individual cards (e.g. "dog-0", "dog-1")
  pairId: string;   // Identifier for matching (e.g. "dog")
  emoji: string;
  label: string;
  colorClass: string;
  isFlipped: boolean;
  isMatched: boolean;
}

/**
 * Generates and shuffles 16 cards (8 pairs of animals) for the game grid.
 */
export function generateMemoryCards(): CardState[] {
  // Duplicate the 8 animals to make 16 cards (8 pairs)
  const duplicated = ANIMALS.flatMap((animal) => [
    {
      uniqueId: `${animal.id}-0`,
      pairId: animal.id,
      emoji: animal.emoji,
      label: animal.label,
      colorClass: animal.colorClass,
      isFlipped: false,
      isMatched: false,
    },
    {
      uniqueId: `${animal.id}-1`,
      pairId: animal.id,
      emoji: animal.emoji,
      label: animal.label,
      colorClass: animal.colorClass,
      isFlipped: false,
      isMatched: false,
    },
  ]);

  // Shuffle using Fisher-Yates algorithm
  const shuffled = [...duplicated];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}
