import { LEVELS, SUITS, TRICKS_PER_ROUND } from '../constants/scoring';
import { Bid, Game, Level, Round, Suit, Team, TeamId } from '../types/game';
import { isMisere } from './scoring';

const STORAGE_KEY = '500-game-state';
const SCHEMA_VERSION = '3.0';

const LEGACY_SUITS: Record<string, Suit> = {
  Spades: '♠️',
  Clubs: '♣️',
  Diamonds: '♦️',
  Hearts: '♥️',
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isTeamId = (value: unknown): value is TeamId =>
  value === 0 || value === 1;

const parseTeam = (value: unknown, id: TeamId): Team | null => {
  if (!isRecord(value) || value.id !== id) return null;
  const { icon, players } = value;
  if (typeof icon !== 'string' || !Array.isArray(players)) return null;
  if (players.length === 0) return null;
  if (!players.every((p): p is string => typeof p === 'string')) return null;
  return { id, icon, players };
};

const parseBid = (value: unknown): Bid | null => {
  if (!isRecord(value)) return null;

  const suit = SUITS.find(
    (s) => s === value.suit || s === LEGACY_SUITS[String(value.suit)]
  );
  // Version 2.0 stored the whole team in each bid.
  const teamId = isRecord(value.team) ? value.team.id : value.teamId;
  const { level, tricksWon } = value;

  if (!suit || !isTeamId(teamId)) return null;
  if (level !== null && !LEVELS.includes(level as Level)) return null;
  if (
    typeof tricksWon !== 'number' ||
    !Number.isInteger(tricksWon) ||
    tricksWon < 0 ||
    tricksWon > TRICKS_PER_ROUND
  ) {
    return null;
  }

  return {
    level: isMisere(suit) ? null : (level as Level | null),
    suit,
    teamId,
    tricksWon,
  };
};

const parseRound = (value: unknown): Round | null => {
  if (!isRecord(value)) return null;
  const { id, timestamp } = value;
  const bid = parseBid(value.bid);
  if (typeof id !== 'string' || typeof timestamp !== 'number' || !bid) {
    return null;
  }
  return { id, bid, timestamp };
};

/**
 * Checks saved or imported data and returns a game, or null if it is not
 * valid. Reads the current format and version 2.0, whose stored scores are
 * ignored because they are worked out from the rounds.
 */
export const parseGame = (json: string): Game | null => {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return null;
  }
  if (!isRecord(data)) return null;
  if (!Array.isArray(data.teams) || data.teams.length !== 2) return null;
  if (!Array.isArray(data.rounds)) return null;

  const first = parseTeam(data.teams[0], 0);
  const second = parseTeam(data.teams[1], 1);
  const rounds = data.rounds.map(parseRound);
  if (!first || !second) return null;
  if (!rounds.every((round): round is Round => round !== null)) return null;

  return { teams: [first, second], rounds };
};

export const serializeGame = (game: Game): string =>
  JSON.stringify({ schemaVersion: SCHEMA_VERSION, ...game }, null, 2);

export const loadGame = (): Game | null => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === null ? null : parseGame(saved);
};

export const saveGame = (game: Game | null): void => {
  if (game) localStorage.setItem(STORAGE_KEY, serializeGame(game));
  else localStorage.removeItem(STORAGE_KEY);
};
