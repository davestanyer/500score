import { FormEvent, ReactNode, useState } from 'react';
import {
  LEVELS,
  SUITS,
  SUIT_NAMES,
  TRICKS_PER_ROUND,
} from '../constants/scoring';
import { TEAM_COLORS } from '../constants/teamColors';
import { Bid, Level, Suit, Team, TeamId } from '../types/game';
import {
  calculateRoundScore,
  isMisere,
  otherTeam,
  teamName,
} from '../utils/scoring';
import Button from './ui/Button';
import OptionButton from './ui/OptionButton';
import ScoreChip from './ui/ScoreChip';
import SuitIcon from './ui/SuitIcon';

const TRICKS = Array.from({ length: TRICKS_PER_ROUND + 1 }, (_, i) => i);

interface BidFormProps {
  teams: Team[];
  initialBid?: Bid;
  submitLabel: string;
  onSubmit: (bid: Bid) => void;
  disabled?: boolean;
  /** Extra buttons shown beside the submit button. */
  children?: ReactNode;
}

export default function BidForm({
  teams,
  initialBid,
  submitLabel,
  onSubmit,
  disabled = false,
  children,
}: BidFormProps) {
  const [suit, setSuit] = useState<Suit>(initialBid?.suit ?? '♠️');
  // Remembered while a Misere is selected, so changing back to a suit always
  // has a level.
  const [suitLevel, setSuitLevel] = useState<Level>(initialBid?.level ?? 6);
  const [teamId, setTeamId] = useState<TeamId>(initialBid?.teamId ?? 0);
  const [tricksWon, setTricksWon] = useState(initialBid?.tricksWon ?? 0);

  const level = isMisere(suit) ? null : suitLevel;
  const bid: Bid = { level, suit, teamId, tricksWon };
  const [biddingScore, otherScore] = calculateRoundScore(bid);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit(bid);
    setTricksWon(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={disabled} className="space-y-5">
        <Field label="Bidding Team">
          <div className="grid gap-2 sm:grid-cols-2">
            {teams.map((team) => (
              <OptionButton
                key={team.id}
                selected={teamId === team.id}
                onClick={() => setTeamId(team.id)}
                className="flex items-stretch text-left"
              >
                <span
                  aria-hidden="true"
                  className={`flex w-12 shrink-0 items-center justify-center border-r-3 text-2xl ${TEAM_COLORS[team.id]}`}
                >
                  {team.icon}
                </span>
                <span className="min-w-0 self-center break-words px-3 py-2">
                  {teamName(team)}
                </span>
              </OptionButton>
            ))}
          </div>
        </Field>

        <Field label="Suit">
          <div className="grid grid-cols-12 gap-2">
            {SUITS.map((s) => {
              const hasIcon = SUIT_NAMES[s] !== s;
              const selected = suit === s;

              return (
                <OptionButton
                  key={s}
                  selected={selected}
                  onClick={() => setSuit(s)}
                  className={`flex flex-col items-center justify-center gap-2 text-xs sm:text-sm ${
                    hasIcon ? 'col-span-3 py-3 sm:py-4' : 'col-span-4'
                  }`}
                >
                  <SuitIcon
                    suit={s}
                    plain={selected}
                    className="h-9 w-9 sm:h-12 sm:w-12"
                  />
                  {SUIT_NAMES[s]}
                </OptionButton>
              );
            })}
          </div>
        </Field>

        {level !== null && (
          <Field label="Level">
            <div className="grid grid-cols-5 gap-2">
              {LEVELS.map((l) => (
                <OptionButton
                  key={l}
                  selected={level === l}
                  onClick={() => setSuitLevel(l)}
                  className="score py-2 text-3xl"
                >
                  {l}
                </OptionButton>
              ))}
            </div>
          </Field>
        )}

        <Field label="Tricks Won">
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-11 sm:gap-1.5">
            {TRICKS.map((tricks) => (
              <OptionButton
                key={tricks}
                selected={tricksWon === tricks}
                onClick={() => setTricksWon(tricks)}
                className="score text-xl"
              >
                {tricks}
              </OptionButton>
            ))}
          </div>
        </Field>

        {!disabled && (
          <div className="border-3 bg-sunk p-3">
            <h3 className="mb-2 text-sm font-bold">This round scores</h3>
            <dl className="space-y-2">
              <Preview team={teams[teamId]} score={biddingScore} />
              <Preview team={teams[otherTeam(teamId)]} score={otherScore} />
            </dl>
          </div>
        )}

        <div className="flex gap-3">
          {children}
          <Button type="submit" variant="primary" size="lg" className="flex-1">
            {submitLabel}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 font-extrabold">{label}</legend>
      {children}
    </fieldset>
  );
}

function Preview({ team, score }: { team: Team; score: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="min-w-0 break-words font-bold">{teamName(team)}</dt>
      <dd>
        <ScoreChip score={score} />
      </dd>
    </div>
  );
}
