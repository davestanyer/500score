import { ReactNode, useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { SUIT_NAMES, TRICKS_PER_ROUND } from '../constants/scoring';
import { Bid, Round, Team } from '../types/game';
import { calculateRoundScore, otherTeam, teamName } from '../utils/scoring';
import EditRoundModal from './EditRoundModal';
import Button from './ui/Button';
import Card from './ui/Card';

interface RoundHistoryProps {
  rounds: Round[];
  teams: Team[];
  onDelete: (id: string) => void;
  onEdit: (id: string, bid: Bid) => void;
}

export default function RoundHistory({
  rounds,
  teams,
  onDelete,
  onEdit,
}: RoundHistoryProps) {
  const [editing, setEditing] = useState<Round | null>(null);

  return (
    <Card>
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Round History</h2>
      <ol reversed className="space-y-3">
        {rounds
          .map((round, index) => {
            const { bid } = round;
            const [biddingScore, otherScore] = calculateRoundScore(bid);
            const number = index + 1;

            return (
              <li
                key={round.id}
                className="rounded-lg border border-gray-200 bg-gray-50 p-3 sm:p-4 dark:border-gray-600 dark:bg-gray-700"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-bold">Round {number}</h3>
                  <time className="text-sm text-gray-600 dark:text-gray-300">
                    {new Date(round.timestamp).toLocaleTimeString()}
                  </time>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <TeamResult team={teams[bid.teamId]} score={biddingScore}>
                    <p>
                      Bid: {bid.level} {SUIT_NAMES[bid.suit]}
                    </p>
                    <p>Tricks: {bid.tricksWon}</p>
                  </TeamResult>
                  <TeamResult
                    team={teams[otherTeam(bid.teamId)]}
                    score={otherScore}
                  >
                    <p>Tricks: {TRICKS_PER_ROUND - bid.tricksWon}</p>
                  </TeamResult>
                </div>

                <div className="mt-3 flex gap-2 border-t border-gray-200 pt-3 dark:border-gray-600">
                  <Button
                    aria-label={`Edit round ${number}`}
                    onClick={() => setEditing(round)}
                  >
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    aria-label={`Delete round ${number}`}
                    onClick={() => onDelete(round.id)}
                    className="text-red-700 dark:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </li>
            );
          })
          .reverse()}
      </ol>

      {editing && (
        <EditRoundModal
          bid={editing.bid}
          teams={teams}
          onSave={(bid) => {
            onEdit(editing.id, bid);
            setEditing(null);
          }}
          onCancel={() => setEditing(null)}
        />
      )}
    </Card>
  );
}

interface TeamResultProps {
  team: Team;
  score: number;
  children: ReactNode;
}

function TeamResult({ team, score, children }: TeamResultProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1 text-sm text-gray-600 dark:text-gray-300">
      <p className="break-words text-base font-bold text-gray-800 dark:text-gray-100">
        {team.icon} {teamName(team)}
      </p>
      {children}
      <p
        className={`mt-auto text-lg font-bold tabular-nums ${
          score >= 0
            ? 'text-green-700 dark:text-green-400'
            : 'text-red-700 dark:text-red-400'
        }`}
      >
        {score > 0 && '+'}
        {score}
      </p>
    </div>
  );
}
