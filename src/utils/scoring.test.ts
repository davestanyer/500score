import { describe, expect, it } from 'vitest';
import { Bid, Level, Suit } from '../types/game';
import { calculateBidPoints, calculateRoundScore, isGameOver } from './scoring';

const team = { id: 0, icon: '🦁', score: 0, players: ['A', 'B'] };
const bid = (level: Level | null, suit: Suit, tricksWon: number): Bid => ({
  level,
  suit,
  team,
  tricksWon,
});

describe('calculateBidPoints', () => {
  it.each<[Level | null, Suit, number]>([
    [6, '♠️', 40],
    [7, '♣️', 160],
    [8, '♦️', 280],
    [10, '♥️', 500],
    [10, 'No-Trump', 520],
    [null, 'Misere', 250],
    [null, 'Open Misere', 500],
  ])('%s %s is worth %i', (level, suit, points) => {
    expect(calculateBidPoints(level, suit)).toBe(points);
  });

  it('understands the suit names used by old saved games', () => {
    expect(calculateBidPoints(6, 'Hearts' as Suit)).toBe(100);
  });
});

describe('calculateRoundScore', () => {
  it('scores a made bid, plus 10 per trick to the opposition', () => {
    expect(calculateRoundScore(bid(7, '♠️', 8))).toEqual([140, 20]);
  });

  it('subtracts the bid when it fails', () => {
    expect(calculateRoundScore(bid(7, '♠️', 6))).toEqual([-140, 40]);
  });

  it('scores Misere on taking no tricks, with nothing to the opposition', () => {
    expect(calculateRoundScore(bid(null, 'Misere', 0))).toEqual([250, 0]);
    expect(calculateRoundScore(bid(null, 'Misere', 1))).toEqual([-250, 0]);
  });
});

describe('isGameOver', () => {
  it.each<[number[], [boolean, number]]>([
    [[490, -490], [false, -1]],
    [[500, 0], [true, 0]],
    [[0, 500], [true, 1]],
    [[-500, 0], [true, 1]],
    [[0, -500], [true, 0]],
  ])('%j gives %j', (scores, result) => {
    expect(isGameOver(scores)).toEqual(result);
  });
});
