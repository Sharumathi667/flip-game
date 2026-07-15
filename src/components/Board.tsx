import React from "react";
import { CardState } from "../utils/animals";
import { Card } from "./Card";

interface BoardProps {
  cards: CardState[];
  onCardClick: (index: number) => void;
  disabled: boolean;
}

export const Board: React.FC<BoardProps> = ({ cards, onCardClick, disabled }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="grid grid-cols-4 gap-3 md:gap-4 p-4 rounded-3xl glass-panel shadow-lg">
        {cards.map((card, index) => (
          <Card
            key={card.uniqueId}
            card={card}
            onClick={() => onCardClick(index)}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
};
