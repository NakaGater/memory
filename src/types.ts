export type Suit = '♠' | '♥' | '♦' | '♣';

export interface CardData {
  id: number;
  pairId: number;
  rank: string;
  suit: Suit;
  isFlipped: boolean;
  isMatched: boolean;
}
