import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  Download,
  LucideIcon,
  Moon,
  Redo,
  RotateCcw,
  Sun,
  Undo,
  Upload,
} from 'lucide-react';
import { Game } from '../types/game';
import { parseGame, serializeGame } from '../utils/gameData';
import ConfirmResetModal from './ConfirmResetModal';
import Button from './ui/Button';

interface HeaderProps {
  game: Game | null;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onReset: () => void;
  onImport: (game: Game) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const downloadGame = (game: Game) => {
  const url = URL.createObjectURL(
    new Blob([serializeGame(game)], { type: 'application/json' })
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `500score-game-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export default function Header({
  game,
  darkMode,
  onToggleDarkMode,
  onReset,
  onImport,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: HeaderProps) {
  const [showResetModal, setShowResetModal] = useState(false);
  const [importError, setImportError] = useState('');
  const [importedName, setImportedName] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!importedName) return;
    const timeout = setTimeout(() => setImportedName(''), 5000);
    return () => clearTimeout(timeout);
  }, [importedName]);

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    setImportedName('');
    try {
      const imported = parseGame(await file.text());
      if (imported) {
        onImport(imported);
        setImportedName(file.name);
      }
      setImportError(
        imported ? '' : `"${file.name}" is not a valid 500Score game file.`
      );
    } catch {
      setImportError(`Could not read the game file "${file.name}".`);
    }
    // Lets the same file be chosen again.
    input.value = '';
  };

  return (
    <header className="mb-6 sm:mb-10">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <h1 className="display flex items-center text-3xl sm:text-5xl">
          <span className="-rotate-3 border-3 bg-paper px-2 py-1 shadow-hard-sm">
            500
          </span>
          <span className="pl-2">Score</span>
        </h1>

        <div className="order-last flex w-full gap-3 lg:order-none lg:ml-auto lg:w-auto">
          {game && (
            <>
              <ToolbarButton
                icon={Undo}
                label="Undo"
                onClick={onUndo}
                disabled={!canUndo}
              />
              <ToolbarButton
                icon={Redo}
                label="Redo"
                onClick={onRedo}
                disabled={!canRedo}
              />
              <ToolbarButton
                icon={Download}
                label="Export"
                onClick={() => downloadGame(game)}
              />
            </>
          )}
          <ToolbarButton
            icon={Upload}
            label="Import"
            onClick={() => fileInput.current?.click()}
          />
          {game && (
            <ToolbarButton
              icon={RotateCcw}
              label="Reset"
              onClick={() => setShowResetModal(true)}
            />
          )}
          <input
            ref={fileInput}
            type="file"
            accept=".json"
            aria-label="Game file"
            onChange={handleImport}
            className="hidden"
          />
        </div>

        <Button
          className="ml-auto lg:ml-0"
          aria-label={darkMode ? 'Use light mode' : 'Use dark mode'}
          onClick={onToggleDarkMode}
        >
          {darkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>
      </div>

      <div role="status">
        {importedName && (
          <p className="mt-4 border-3 bg-mint p-3 font-bold text-coal">
            Game imported from &quot;{importedName}&quot;.
          </p>
        )}
      </div>

      {importError && (
        <p
          role="alert"
          className="mt-4 border-3 bg-danger p-3 font-bold text-coal"
        >
          {importError}
        </p>
      )}

      {showResetModal && (
        <ConfirmResetModal
          onConfirm={() => {
            onReset();
            setShowResetModal(false);
          }}
          onCancel={() => setShowResetModal(false)}
        />
      )}
    </header>
  );
}

interface ToolbarButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

function ToolbarButton({ icon: Icon, label, ...props }: ToolbarButtonProps) {
  return (
    <Button aria-label={label} title={label} {...props}>
      <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
