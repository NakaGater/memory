import type { CardData } from './types';

interface CardProps {
  card: CardData;
  onClick: (id: number) => void;
  disabled: boolean;
}

export default function Card({ card, onClick, disabled }: CardProps) {
  const isOpen = card.isFlipped || card.isMatched;
  const canClick = !isOpen && !disabled;
  const isRed = card.suit === '♥' || card.suit === '♦';

  return (
    <div
      className={`card ${isOpen ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
      onClick={() => canClick && onClick(card.id)}
    >
      <div className="card-inner">
        <div className="card-back">
          <div className="back-pattern" />
        </div>
        <div className={`card-front ${isRed ? 'red' : 'black'}`}>
          <span className="corner top-left">
            <span className="rank">{card.rank}</span>
            <span className="suit-small">{card.suit}</span>
          </span>
          <span className="center-suit">{card.suit}</span>
          <span className="corner bottom-right">
            <span className="rank">{card.rank}</span>
            <span className="suit-small">{card.suit}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
