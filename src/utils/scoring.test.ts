import { describe, expect, it } from 'vitest';
import { Bid, Level, Suit, TeamId } from '../types/game';
import { calculateBidPoints, calculateRoundScore, findWinner } from './scoring';

const bid = (level: Level | null, suit: Suit, tricksWon: number): Bid => ({
  level,
  suit,
  teamId: 0,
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

describe('findWinner', () => {
  it.each<[[number, number], TeamId | null]>([
    [[490, -490], null],
    [[500, 0], 0],
    [[0, 500], 1],
    [[-500, 0], 1],
    [[0, -500], 0],
  ])('%j gives %j', (scores, winner) => {
    expect(findWinner(scores)).toBe(winner);
  });
});
