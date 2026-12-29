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
    <div className="mx-auto min-h-dvh max-w-6xl px-3 pb-8 pt-4 sm:px-6 sm:py-8">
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
          <div className="space-y-6 sm:space-y-8">
            <Scoreboard teams={game.teams} scores={scores} winner={winner} />
            <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-[3fr_2fr]">
              <Card
                title="New Round"
                aside={
                  winner === null && (
                    // A new key restarts the timer when the latest round changes.
                    <RoundTimer
                      key={rounds[rounds.length - 1]?.id ?? 'first'}
                    />
                  )
                }
              >
                <BidForm
                  teams={game.teams}
                  submitLabel="Submit Round"
                  onSubmit={addRound}
                  disabled={winner !== null}
                />
              </Card>
              <ScoringReference />
            </div>
            {rounds.length > 0 && (
              <RoundHistory
                rounds={rounds}
                teams={game.teams}
                onDelete={deleteRound}
                onEdit={editRound}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
