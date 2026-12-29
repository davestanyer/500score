import {
  BASE_SCORES,
  OPPOSITION_TRICK_POINTS,
  POINTS_PER_LEVEL,
  TRICKS_PER_ROUND,
  WINNING_SCORE,
} from '../constants/scoring';
import { Bid, Level, Round, Suit, Team, TeamId } from '../types/game';

export const teamName = (team: Team): string => team.players.join(' & ');

export const otherTeam = (id: TeamId): TeamId => (id === 0 ? 1 : 0);

export const isMisere = (suit: Suit): boolean =>
  suit === 'Misere' || suit === 'Open Misere';

export const calculateBidPoints = (level: Level | null, suit: Suit): number => {
  if (isMisere(suit)) return BASE_SCORES[suit];
  // Older versions could save a suit bid without a level. It scored nothing.
  if (level === null) return 0;
  return BASE_SCORES[suit] + (level - 6) * POINTS_PER_LEVEL;
};

/** Points the non-bidding team earns for its tricks. */
export const calculateOppositionPoints = ({
  level,
  suit,
  tricksWon,
}: Pick<Bid, 'level' | 'suit' | 'tricksWon'>): number =>
  isMisere(suit) || level === null
    ? 0
    : (TRICKS_PER_ROUND - tricksWon) * OPPOSITION_TRICK_POINTS;

/** Returns [bidding team's score, other team's score]. */
export const calculateRoundScore = (bid: Bid): [number, number] => {
  const points = calculateBidPoints(bid.level, bid.suit);
  const made = isMisere(bid.suit)
    ? bid.tricksWon === 0
    : bid.tricksWon >= (bid.level ?? 0);
  return [made ? points : -points, calculateOppositionPoints(bid)];
};

/** Total scores, indexed by team id. */
export const calculateTotals = (rounds: Round[]): [number, number] => {
  const totals: [number, number] = [0, 0];
  for (const { bid } of rounds) {
    const [bidding, opposition] = calculateRoundScore(bid);
    totals[bid.teamId] += bidding;
    totals[otherTeam(bid.teamId)] += opposition;
  }
  return totals;
};

/**
 * Returns the winning team, or null while the game is still going.
 *
 * A team must make its own bid to win. Points earned while the other team bids
 * can take it past 500, but do not end the game.
 */
export const findWinner = (rounds: Round[]): TeamId | null => {
  const totals: [number, number] = [0, 0];
  for (const { bid } of rounds) {
    const [bidding, opposition] = calculateRoundScore(bid);
    const other = otherTeam(bid.teamId);
    totals[bid.teamId] += bidding;
    totals[other] += opposition;

    if (bidding > 0 && totals[bid.teamId] >= WINNING_SCORE) return bid.teamId;
    if (totals[bid.teamId] <= -WINNING_SCORE) return other;
  }
  return null;
};
