import { FormEvent, useState } from 'react';
import { TEAM_ICONS } from '../constants/teamIcons';
import { Team, TeamId } from '../types/game';
import TeamSetup from './TeamSetup';
import Button from './ui/Button';
import Card from './ui/Card';
import OptionButton from './ui/OptionButton';

const TEAM_IDS: TeamId[] = [0, 1];
const PLAYER_COUNTS = [4, 6];

interface PlayerSetupProps {
  onComplete: (teams: Team[]) => void;
}

export default function PlayerSetup({ onComplete }: PlayerSetupProps) {
  const [playerCount, setPlayerCount] = useState(4);
  // Always holds three names a team, so switching count keeps what was typed.
  const [teams, setTeams] = useState<Team[]>(() =>
    TEAM_IDS.map((id) => ({
      id,
      icon: TEAM_ICONS[id].emoji,
      players: ['', '', ''],
    }))
  );

  const visibleTeams = teams.map((team) => ({
    ...team,
    players: team.players.slice(0, playerCount / 2),
  }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onComplete(
      visibleTeams.map((team) => ({
        ...team,
        players: team.players.map((name) => name.trim()),
      }))
    );
  };

  const updateTeam = (id: TeamId, change: (team: Team) => Team) =>
    setTeams((current) =>
      current.map((team) => (team.id === id ? change(team) : team))
    );

  return (
    <Card className="mx-auto max-w-lg">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Player Setup</h2>
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <fieldset>
          <legend className="mb-2 text-sm font-medium">
            Number of Players
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {PLAYER_COUNTS.map((count) => (
              <OptionButton
                key={count}
                selected={playerCount === count}
                onClick={() => setPlayerCount(count)}
                className="font-medium"
              >
                {count} Players
              </OptionButton>
            ))}
          </div>
        </fieldset>

        {visibleTeams.map((team) => (
          <TeamSetup
            key={team.id}
            team={team}
            onIconChange={(icon) =>
              updateTeam(team.id, (current) => ({ ...current, icon }))
            }
            onPlayerChange={(index, name) =>
              updateTeam(team.id, (current) => ({
                ...current,
                players: current.players.map((player, i) =>
                  i === index ? name : player
                ),
              }))
            }
          />
        ))}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Start Game
        </Button>
      </form>
    </Card>
  );
}
