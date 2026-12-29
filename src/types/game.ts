export type Suit =
  | '♠️'
  | '♥️'
  | '♦️'
  | '♣️'
  | 'No-Trump'
  | 'Misere'
  | 'Open Misere';
export type Level = 6 | 7 | 8 | 9 | 10;

/** A team's id is its index in `Game.teams`. */
export type TeamId = 0 | 1;

export interface Team {
  id: TeamId;
  icon: string;
  players: string[];
}

export interface Bid {
  /** Null for Misere bids, which have no level. */
  level: Level | null;
  suit: Suit;
  teamId: TeamId;
  tricksWon: number;
}

export interface Round {
  id: string;
  bid: Bid;
  timestamp: number;
}

/** Everything that is stored. Scores and the winner are derived from it. */
export interface Game {
  teams: Team[];
  rounds: Round[];
}
