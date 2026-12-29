import { describe, expect, it } from 'vitest';
import { Game } from '../types/game';
import { parseGame, serializeGame } from './gameData';
import { calculateTotals } from './scoring';

const game: Game = {
  teams: [
    { id: 0, icon: '🦁', players: ['A', 'B'] },
    { id: 1, icon: '🐯', players: ['C', 'D'] },
  ],
  rounds: [
    {
      id: 'a',
      timestamp: 1,
      bid: { level: 7, suit: '♥️', teamId: 1, tricksWon: 8 },
    },
  ],
};

const withBid = (bid: object) =>
  JSON.stringify({ ...game, rounds: [{ ...game.rounds[0], bid }] });

describe('parseGame', () => {
  it('reads back what it wrote', () => {
    expect(parseGame(serializeGame(game))).toEqual(game);
  });

  it('reads old bids, which hold the whole team and may name the suit', () => {
    const team = { ...game.teams[1], score: 0 };
    const json = withBid({ level: 7, suit: 'Hearts', team, tricksWon: 8 });
    expect(parseGame(json)).toEqual(game);
  });

  it('keeps old games holding a suit bid saved without a level', () => {
    const team = game.teams[0];
    const json = withBid({ level: null, suit: '♠️', team, tricksWon: 3 });
    expect(calculateTotals(parseGame(json)!.rounds)).toEqual([0, 0]);
  });

  it.each([
    ['suit', { suit: 'Stars' }],
    ['level', { level: 11 }],
    ['team', { teamId: 2 }],
    ['number of tricks', { tricksWon: 11 }],
  ])('rejects an unknown %s', (_, change) => {
    expect(parseGame(withBid({ ...game.rounds[0].bid, ...change }))).toBeNull();
  });
});
