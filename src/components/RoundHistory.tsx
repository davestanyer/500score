import { ReactNode, useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { SUIT_NAMES, TRICKS_PER_ROUND } from '../constants/scoring';
import { TEAM_COLORS } from '../constants/teamColors';
import { Bid, Round, Team } from '../types/game';
import { calculateRoundScore, otherTeam, teamName } from '../utils/scoring';
import EditRoundModal from './EditRoundModal';
import Button from './ui/Button';
import Card from './ui/Card';
import ScoreChip from './ui/ScoreChip';
import SuitIcon from './ui/SuitIcon';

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
    <Card title="Round History">
      <ol reversed className="-my-3 divide-y-3 divide-ink sm:-my-5">
        {rounds
          .map((round, index) => {
            const { bid } = round;
            const [biddingScore, otherScore] = calculateRoundScore(bid);
            const number = index + 1;

            return (
              <li
                key={round.id}
                className="grid grid-cols-2 gap-3 py-4 lg:grid-cols-[7rem_1fr_1fr_auto] lg:items-center lg:gap-6"
              >
                <div className="col-span-2 flex items-baseline justify-between lg:col-span-1 lg:block">
                  <h3 className="display">Round {number}</h3>
                  <time className="text-sm text-muted">
                    {new Date(round.timestamp).toLocaleTimeString()}
                  </time>
                </div>

                <TeamResult team={teams[bid.teamId]} score={biddingScore}>
                  <span className="inline-flex items-center gap-1 font-bold text-ink">
                    Bid {bid.level} {SUIT_NAMES[bid.suit]}
                    <SuitIcon suit={bid.suit} className="h-4 w-4" />
                  </span>
                  <span>Tricks: {bid.tricksWon}</span>
                </TeamResult>
                <TeamResult
                  team={teams[otherTeam(bid.teamId)]}
                  score={otherScore}
                >
                  <span>Tricks: {TRICKS_PER_ROUND - bid.tricksWon}</span>
                </TeamResult>

                <div className="col-span-2 flex gap-3 lg:col-span-1">
                  <Button
                    aria-label={`Edit round ${number}`}
                    onClick={() => setEditing(round)}
                  >
                    <Edit aria-hidden="true" className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    aria-label={`Delete round ${number}`}
                    onClick={() => onDelete(round.id)}
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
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
    <div className="flex min-w-0 flex-col items-start gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
      <div className="min-w-0 max-w-full">
        <p
          className={`w-fit max-w-full break-words px-2 py-0.5 font-bold text-coal ${TEAM_COLORS[team.id]}`}
        >
          {teamName(team)}
        </p>
        <p className="mt-1 flex flex-col text-sm text-muted">{children}</p>
      </div>
      <div className="mt-auto shrink-0 lg:mt-0">
        <ScoreChip score={score} />
      </div>
    </div>
  );
}
