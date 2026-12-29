import { Trophy } from 'lucide-react';
import { Team, TeamId } from '../types/game';
import { teamName } from '../utils/scoring';

interface ScoreboardProps {
  teams: Team[];
  scores: [number, number];
  winner: TeamId | null;
}

export default function Scoreboard({ teams, scores, winner }: ScoreboardProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6">
      {teams.map((team) => {
        const score = scores[team.id];
        const isWinner = team.id === winner;

        return (
          <section
            key={team.id}
            className={`flex min-w-0 flex-col rounded-2xl border p-3 shadow-lg sm:p-6 ${
              isWinner
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950'
                : 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800'
            }`}
          >
            <div className="mb-2 flex flex-wrap items-center gap-2 sm:mb-4">
              <span aria-hidden="true" className="text-2xl">
                {team.icon}
              </span>
              <h2 className="min-w-0 break-words font-bold sm:text-xl">
                {teamName(team)}
              </h2>
              {isWinner && (
                <span className="flex items-center gap-1 rounded-lg bg-amber-300 px-2 py-1 text-xs font-bold text-amber-950">
                  <Trophy aria-hidden="true" className="h-4 w-4" />
                  WINNER
                </span>
              )}
            </div>

            <p className="mt-auto flex flex-wrap items-baseline gap-x-2">
              <span
                className={`text-4xl font-black tabular-nums ${
                  score >= 0
                    ? 'text-green-700 dark:text-green-400'
                    : 'text-red-700 dark:text-red-400'
                }`}
              >
                {score}
              </span>
              <span className="text-sm font-medium text-gray-600 sm:text-lg dark:text-gray-300">
                points
              </span>
            </p>
          </section>
        );
      })}
    </div>
  );
}
