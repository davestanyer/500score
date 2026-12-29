import BidForm from './components/BidForm';
import Header from './components/Header';
import PlayerSetup from './components/PlayerSetup';
import RoundHistory from './components/RoundHistory';
import RoundTimer from './components/RoundTimer';
import Scoreboard from './components/Scoreboard';
import ScoringReference from './components/ScoringReference';
import Card from './components/ui/Card';
import { useDarkMode } from './hooks/useDarkMode';
import { useGame } from './hooks/useGame';
import { calculateTotals, findWinner } from './utils/scoring';

export default function App() {
  const [darkMode, toggleDarkMode] = useDarkMode();
  const {
    game,
    startGame,
    importGame,
    resetGame,
    addRound,
    editRound,
    deleteRound,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useGame();

  const rounds = game?.rounds ?? [];
  const scores = calculateTotals(rounds);
  const winner = findWinner(rounds);

  return (
    <div className="min-h-dvh bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-4 sm:py-8">
        <Header
          game={game}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onReset={resetGame}
          onImport={importGame}
          onUndo={undo}
          onRedo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
        />

        <main>
          {!game ? (
            <PlayerSetup onComplete={startGame} />
          ) : (
            <div className="space-y-4 sm:space-y-6">
              <Scoreboard teams={game.teams} scores={scores} winner={winner} />
              {winner === null && (
                // A new key restarts the timer whenever the latest round changes.
                <RoundTimer
                  key={game.rounds[game.rounds.length - 1]?.id ?? 'first'}
                />
              )}
              <div className="grid items-start gap-4 sm:gap-6 md:grid-cols-2">
                <Card>
                  <h2 className="mb-4 text-xl font-bold sm:text-2xl">
                    New Round
                  </h2>
                  <BidForm
                    teams={game.teams}
                    submitLabel="Submit Round"
                    onSubmit={addRound}
                    disabled={winner !== null}
                  />
                </Card>
                <ScoringReference />
              </div>
              {game.rounds.length > 0 && (
                <RoundHistory
                  rounds={game.rounds}
                  teams={game.teams}
                  onDelete={deleteRound}
                  onEdit={editRound}
                />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
