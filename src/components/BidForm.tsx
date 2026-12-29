import { FormEvent, ReactNode, useState } from 'react';
import {
  LEVELS,
  SUITS,
  SUIT_NAMES,
  TRICKS_PER_ROUND,
} from '../constants/scoring';
import { Bid, Level, Suit, Team, TeamId } from '../types/game';
import {
  calculateOppositionPoints,
  isMisere,
  teamName,
} from '../utils/scoring';
import Button from './ui/Button';
import OptionButton from './ui/OptionButton';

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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({ level, suit, teamId, tricksWon });
    setTricksWon(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={disabled} className="space-y-4 sm:space-y-6">
        <Field label="Suit">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {SUITS.map((s) => (
              <OptionButton
                key={s}
                selected={suit === s}
                onClick={() => setSuit(s)}
                className="flex flex-col items-center justify-center gap-1 px-2 py-2 text-sm font-medium"
              >
                {SUIT_NAMES[s] !== s && (
                  <span
                    aria-hidden="true"
                    className={`text-2xl leading-none dark:drop-shadow-[0_0_3px_white] ${
                      suit === s ? 'drop-shadow-[0_0_3px_white]' : ''
                    }`}
                  >
                    {s}
                  </span>
                )}
                {SUIT_NAMES[s]}
              </OptionButton>
            ))}
          </div>
        </Field>

        {level !== null && (
          <Field label="Level">
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {LEVELS.map((l) => (
                <OptionButton
                  key={l}
                  selected={level === l}
                  onClick={() => setSuitLevel(l)}
                  className="text-lg font-bold"
                >
                  {l}
                </OptionButton>
              ))}
            </div>
          </Field>
        )}

        <Field label="Bidding Team">
          <div className="grid gap-2 sm:gap-3">
            {teams.map((team) => (
              <OptionButton
                key={team.id}
                selected={teamId === team.id}
                onClick={() => setTeamId(team.id)}
                className="flex items-center gap-3 px-4 py-2 text-left font-medium"
              >
                <span aria-hidden="true" className="text-2xl">
                  {team.icon}
                </span>
                <span className="min-w-0 break-words">{teamName(team)}</span>
              </OptionButton>
            ))}
          </div>
        </Field>

        <Field label="Tricks Won">
          <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {TRICKS.map((tricks) => (
              <OptionButton
                key={tricks}
                selected={tricksWon === tricks}
                onClick={() => setTricksWon(tricks)}
                className="font-bold"
              >
                {tricks}
              </OptionButton>
            ))}
          </div>
        </Field>

        <p className="rounded-lg border border-gray-200 bg-gray-100 p-3 text-sm font-medium text-gray-800 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100">
          Points for non-bidding team:{' '}
          <strong>
            {calculateOppositionPoints({ level, suit, tricksWon })}
          </strong>
        </p>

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
      <legend className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
        {label}
      </legend>
      {children}
    </fieldset>
  );
}
