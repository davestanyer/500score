import { WINNING_SCORE } from '../constants/scoring';
import { TEAM_COLORS } from '../constants/teamColors';
import { Team, TeamId } from '../types/game';
import { teamName } from '../utils/scoring';

interface ScoreboardProps {
  teams: Team[];
  scores: [number, number];
  winner: TeamId | null;
}

export default function Scoreboard({ teams, scores, winner }: ScoreboardProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-8">
      {teams.map((team) => {
        const isWinner = team.id === winner;

        return (
          <section
            key={team.id}
            className={`relative flex min-w-0 flex-col border-3 p-3 text-coal shadow-hard sm:p-5 ${
              isWinner ? 'bg-gold' : TEAM_COLORS[team.id]
            }`}
          >
            <div className="flex items-start gap-2 sm:items-center sm:gap-3">
              <span aria-hidden="true" className="text-2xl sm:text-4xl">
                {team.icon}
              </span>
              <h2 className="min-w-0 break-words text-base font-extrabold leading-tight sm:text-2xl">
                {teamName(team)}
              </h2>
            </div>

            <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3">
              <span className="score text-6xl sm:text-9xl">
                {scores[team.id]}
              </span>
              <span className="text-sm font-bold sm:text-xl">points</span>
            </p>

            <ScoreTrack score={scores[team.id]} />

            {isWinner && (
              <strong className="display absolute -right-2 -top-5 rotate-3 border-3 border-coal bg-paper px-2 py-0.5 text-xs text-ink sm:-top-4 sm:right-5 sm:py-1 sm:text-3xl">
                WINNER
              </strong>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** Shows where a score sits between losing at -500 and winning at 500. */
function ScoreTrack({ score }: { score: number }) {
  const size = (Math.min(Math.abs(score), WINNING_SCORE) / WINNING_SCORE) * 50;

  return (
    <div aria-hidden="true" className="mt-3">
      <div className="relative h-4 border-3 border-coal bg-white sm:h-6">
        <div
          className="absolute inset-y-0 bg-coal"
          style={{ left: `${score < 0 ? 50 - size : 50}%`, width: `${size}%` }}
        />
        <div className="absolute -inset-y-1.5 left-1/2 w-[3px] -translate-x-1/2 bg-coal" />
      </div>
      <div className="mt-1 flex justify-between text-xs font-bold tabular-nums">
        <span>-{WINNING_SCORE}</span>
        <span>{WINNING_SCORE}</span>
      </div>
    </div>
  );
}
