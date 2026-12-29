import { describe, expect, it } from 'vitest';
import { Bid, Level, Round, Suit, TeamId } from '../types/game';
import {
  calculateBidPoints,
  calculateRoundScore,
  calculateTotals,
  findWinner,
} from './scoring';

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
  const round = (
    teamId: TeamId,
    level: Level | null,
    suit: Suit,
    tricksWon: number
  ): Round => ({
    id: `${Math.random()}`,
    bid: { level, suit, teamId, tricksWon },
    timestamp: 1,
  });
  // 250 points to the bidding team and none to the other.
  const misere = (teamId: TeamId) => round(teamId, null, 'Misere', 0);
  // Team 0 is on 490 and team 1 on 270.
  const nearlyThere = [misere(0), misere(1), round(0, 8, '♠️', 8)];

  it('gives no winner before a team has 500', () => {
    expect(findWinner([])).toBeNull();
    expect(findWinner(nearlyThere)).toBeNull();
  });

  it.each<TeamId>([0, 1])('lets team %i win by making a bid', (teamId) => {
    expect(findWinner([misere(teamId), misere(teamId)])).toBe(teamId);
  });

  it('does not let a team win on points from the other team bidding', () => {
    const passive = [...nearlyThere, round(1, 6, '♠️', 6)];
    expect(calculateTotals(passive)).toEqual([530, 310]);
    expect(findWinner(passive)).toBeNull();
    // It wins once it makes a bid of its own, and not if that bid fails.
    expect(findWinner([...passive, round(0, 6, '♠️', 6)])).toBe(0);
    expect(findWinner([...passive, round(0, 6, '♣️', 5)])).toBeNull();
    expect(findWinner([...passive, round(0, 6, '♠️', 5)])).toBeNull();
  });

  it('does not let a failed bid win with 500 or more left', () => {
    const passive = [...nearlyThere, round(1, 6, '♠️', 0)];
    expect(calculateTotals(passive)).toEqual([590, 230]);
    const failed = [...passive, round(0, 6, '♠️', 5)];
    expect(calculateTotals(failed)[0]).toBe(550);
    expect(findWinner(failed)).toBeNull();
  });

  it('gives the win to the bidding team when both teams pass 500', () => {
    const both = [...nearlyThere, round(1, 8, '♥️', 8)];
    expect(calculateTotals(both)).toEqual([510, 570]);
    expect(findWinner(both)).toBe(1);
  });

  it.each<[TeamId, TeamId]>([
    [0, 1],
    [1, 0],
  ])('makes team %i lose at -500', (loser, winner) => {
    expect(findWinner([round(loser, 10, '♥️', 9)])).toBe(winner);
  });
});
