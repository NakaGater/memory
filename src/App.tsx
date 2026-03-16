import { useState, useEffect } from 'react';
import type { CardData } from './types';
import Card from './Card';
import './App.css';

import type { Suit } from './types';

const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7'];
const SUITS: Suit[] = ['♠', '♥', '♦', '♣'];

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createCards(): CardData[] {
  // 各ランクにランダムな2つのスートを割り当て、同ランクがペアになる
  const cards: CardData[] = [];
  RANKS.forEach((rank, rankIndex) => {
    const shuffledSuits = shuffleArray(SUITS);
    const suit1 = shuffledSuits[0];
    const suit2 = shuffledSuits[1];
    cards.push(
      { id: rankIndex * 2, pairId: rankIndex, rank, suit: suit1, isFlipped: false, isMatched: false },
      { id: rankIndex * 2 + 1, pairId: rankIndex, rank, suit: suit2, isFlipped: false, isMatched: false },
    );
  });
  return shuffleArray(cards);
}

export default function App() {
  const [cards, setCards] = useState<CardData[]>(createCards);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const isCleared = cards.length > 0 && cards.every((c) => c.isMatched);

  useEffect(() => {
    if (flippedIds.length !== 2) return;

    const [first, second] = flippedIds;
    const cardA = cards.find((c) => c.id === first)!;
    const cardB = cards.find((c) => c.id === second)!;

    if (cardA.pairId === cardB.pairId) {
      setCards((prev) =>
        prev.map((c) =>
          c.id === first || c.id === second ? { ...c, isMatched: true } : c
        )
      );
      setFlippedIds([]);
    } else {
      setIsChecking(true);
      const timer = setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === first || c.id === second ? { ...c, isFlipped: false } : c
          )
        );
        setFlippedIds([]);
        setIsChecking(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [flippedIds, cards]);

  function handleCardClick(id: number) {
    if (isChecking) return;
    if (flippedIds.length >= 2) return;

    const card = cards.find((c) => c.id === id)!;
    if (card.isFlipped || card.isMatched) return;

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    );

    const newFlipped = [...flippedIds, id];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
    }
  }

  function handleReset() {
    setCards(createCards());
    setFlippedIds([]);
    setMoves(0);
    setIsChecking(false);
  }

  return (
    <div className="app">
      <h1>神経衰弱</h1>
      <p className="moves">Moves: {moves}</p>
      <div className="board">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={handleCardClick}
            disabled={isChecking}
          />
        ))}
      </div>
      {isCleared && (
        <div className="clear-overlay">
          <div className="clear-message">
            <h2>🎉 クリア！</h2>
            <p>{moves} 回でクリアしました！</p>
            <button onClick={handleReset}>もう一度</button>
          </div>
        </div>
      )}
      {!isCleared && (
        <button className="reset-button" onClick={handleReset}>
          リセット
        </button>
      )}
    </div>
  );
}
