import { Level, Suit } from '../types/game';

export const LEVELS: Level[] = [6, 7, 8, 9, 10];

export const TRUMP_SUITS: Suit[] = ['♠️', '♣️', '♦️', '♥️', 'No-Trump'];
export const SUITS: Suit[] = [...TRUMP_SUITS, 'Misere', 'Open Misere'];

export const SUIT_NAMES: Record<Suit, string> = {
  '♠️': 'Spades',
  '♣️': 'Clubs',
  '♦️': 'Diamonds',
  '♥️': 'Hearts',
  'No-Trump': 'No-Trump',
  Misere: 'Misere',
  'Open Misere': 'Open Misere',
};

/** Points for a level 6 bid, or for the whole bid when it is a Misere. */
export const BASE_SCORES: Record<Suit, number> = {
  '♠️': 40,
  '♣️': 60,
  '♦️': 80,
  '♥️': 100,
  'No-Trump': 120,
  Misere: 250,
  'Open Misere': 500,
};

export const POINTS_PER_LEVEL = 100;
export const OPPOSITION_TRICK_POINTS = 10;
export const TRICKS_PER_ROUND = 10;
export const WINNING_SCORE = 500;
