import { useId, useState } from 'react';
import { TEAM_COLORS } from '../constants/teamColors';
import { TEAM_ICONS } from '../constants/teamIcons';
import { Team } from '../types/game';
import Button from './ui/Button';
import OptionButton from './ui/OptionButton';

interface TeamSetupProps {
  team: Team;
  onIconChange: (icon: string) => void;
  onPlayerChange: (index: number, name: string) => void;
}

export default function TeamSetup({
  team,
  onIconChange,
  onPlayerChange,
}: TeamSetupProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const titleId = useId();
  const teamLabel = `Team ${team.id + 1}`;

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      className={`min-w-0 border-3 p-3 text-coal sm:p-4 ${TEAM_COLORS[team.id]}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 id={titleId} className="display text-xl">
          {teamLabel}
        </h3>
        <Button
          aria-expanded={isPickerOpen}
          aria-label={`Change ${teamLabel} icon`}
          onClick={() => setIsPickerOpen((open) => !open)}
        >
          <span className="text-2xl">{team.icon}</span>
          Change icon
        </Button>
      </div>

      {isPickerOpen && (
        <div className="mt-3 grid grid-cols-6 gap-1.5">
          {TEAM_ICONS.map(({ emoji, name }) => (
            <OptionButton
              key={name}
              selected={team.icon === emoji}
              aria-label={name}
              title={name}
              onClick={() => {
                onIconChange(emoji);
                setIsPickerOpen(false);
              }}
              className="text-2xl"
            >
              {emoji}
            </OptionButton>
          ))}
        </div>
      )}

      <div className="mt-3 space-y-3">
        {team.players.map((player, index) => (
          <label key={index} className="block text-sm font-bold">
            Player {index + 1}
            <input
              type="text"
              required
              pattern=".*\S.*"
              title="Enter a name"
              autoComplete="off"
              value={player}
              onChange={(event) => onPlayerChange(index, event.target.value)}
              placeholder={`Enter player ${index + 1}'s name`}
              className="mt-1 block min-h-12 w-full border-3 bg-paper px-3 text-base font-bold text-ink placeholder:font-normal placeholder:text-muted"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
