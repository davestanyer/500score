import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Bid, Game, Round, Team } from '../types/game';
import { loadGame, saveGame } from '../utils/gameData';

interface History {
  games: Game[];
  /** Position of the current game, or -1 before a game has started. */
  index: number;
}

const NO_GAME: History = { games: [], index: -1 };

const push = ({ games, index }: History, game: Game): History => ({
  games: [...games.slice(0, index + 1), game],
  index: index + 1,
});

/** Holds the current game, its undo history, and keeps it saved. */
export function useGame() {
  const [history, setHistory] = useState<History>(() => {
    const saved = loadGame();
    return saved ? push(NO_GAME, saved) : NO_GAME;
  });
  const game = history.games[history.index] ?? null;

  useEffect(() => saveGame(game), [game]);

  const updateRounds = (change: (rounds: Round[]) => Round[]) =>
    setHistory((current) => {
      const { teams, rounds } = current.games[current.index];
      return push(current, { teams, rounds: change(rounds) });
    });

  const moveBy = (step: -1 | 1) =>
    setHistory(({ games, index }) => ({
      games,
      index: Math.min(Math.max(index + step, 0), games.length - 1),
    }));

  return {
    game,
    startGame: (teams: Team[]) =>
      setHistory(push(NO_GAME, { teams, rounds: [] })),
    // Kept in the history, so importing over a game can be undone.
    importGame: (imported: Game) =>
      setHistory((current) => push(current, imported)),
    resetGame: () => setHistory(NO_GAME),
    addRound: (bid: Bid) => {
      const round = { id: uuidv4(), bid, timestamp: Date.now() };
      updateRounds((rounds) => [...rounds, round]);
    },
    editRound: (id: string, bid: Bid) =>
      updateRounds((rounds) =>
        rounds.map((round) => (round.id === id ? { ...round, bid } : round))
      ),
    deleteRound: (id: string) =>
      updateRounds((rounds) => rounds.filter((round) => round.id !== id)),
    undo: () => moveBy(-1),
    redo: () => moveBy(1),
    canUndo: history.index > 0,
    canRedo: history.index < history.games.length - 1,
  };
}
