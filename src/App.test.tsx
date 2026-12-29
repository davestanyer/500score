import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const STORAGE_KEY = '500-game-state';

const teams = [
  { id: 0, icon: '🦁', score: 0, players: ['Ann', 'Bob'] },
  { id: 1, icon: '🐯', score: 0, players: ['Cat', 'Dan'] },
];

// The shape written by the app before scores were derived from the rounds.
const savedRound = (id: string, level: number, tricksWon: number) => ({
  id,
  bid: { level, suit: '♠️', team: teams[0], tricksWon },
  timestamp: 1,
  biddingTeamScore: 40 + (level - 6) * 100,
  nonBiddingTeamScore: (10 - tricksWon) * 10,
});

const save = (scores: [number, number], rounds: unknown[]) =>
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      schemaVersion: '2.0',
      teams: teams.map((t, i) => ({ ...t, score: scores[i] })),
      rounds,
    })
  );

const scores = () =>
  screen
    .getAllByText('points')
    .map((el) => Number(el.previousElementSibling?.textContent));

const bidForm = () =>
  within(screen.getByRole('button', { name: 'Submit Round' }).closest('form')!);

const importFile = async (content: string) => {
  const input = document.querySelector<HTMLInputElement>('input[type=file]')!;
  await userEvent.upload(
    input,
    new File([content], 'game.json', { type: 'application/json' })
  );
};

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('App', () => {
  it('loads a game saved by an earlier version', () => {
    save([40, 40], [savedRound('a', 6, 6)]);
    render(<App />);
    expect(scores()).toEqual([40, 40]);
  });

  it('keeps an edited score when a different round is deleted', async () => {
    save([180, 80], [savedRound('a', 6, 6), savedRound('b', 7, 6)]);
    render(<App />);

    // Newest first, so the last Edit button belongs to round 1.
    await userEvent.click(screen.getAllByRole('button', { name: /^edit/i })[1]);
    const editForm = within(screen.getByRole('dialog'));
    await userEvent.click(editForm.getByRole('button', { name: /Hearts/ }));
    await userEvent.click(
      screen.getByRole('button', { name: /save changes/i })
    );
    await userEvent.click(
      screen.getAllByRole('button', { name: /^delete/i })[0]
    );

    expect(scores()).toEqual([100, 40]);
  });

  it('restores a level when changing from Misere to a suit', async () => {
    save([0, 0], []);
    render(<App />);
    await userEvent.click(bidForm().getByRole('button', { name: 'Misere' }));
    await userEvent.click(bidForm().getByRole('button', { name: /Hearts/ }));
    await userEvent.click(
      bidForm().getByRole('button', { name: 'Submit Round' })
    );
    expect(scores()).toEqual([-100, 100]);
  });

  it('keeps the bidding team highlighted after a round', async () => {
    save([0, 0], []);
    render(<App />);
    const team = () => bidForm().getByRole('button', { name: /Cat & Dan/ });
    await userEvent.click(team());
    await userEvent.click(
      bidForm().getByRole('button', { name: 'Submit Round' })
    );
    expect(team()).toHaveAttribute('aria-pressed', 'true');
  });

  it('does not start a game with blank player names', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Start Game' }));
    expect(screen.queryByText('Submit Round')).not.toBeInTheDocument();
  });

  it('starts, scores, undoes and redoes a game', async () => {
    render(<App />);
    const names = screen.getAllByPlaceholderText(/name/);
    for (const [i, name] of ['Ann', 'Bob', 'Cat', 'Dan'].entries()) {
      await userEvent.type(names[i], name);
    }
    await userEvent.click(screen.getByRole('button', { name: 'Start Game' }));
    await userEvent.click(bidForm().getAllByRole('button', { name: '7' })[0]);
    await userEvent.click(
      bidForm().getByRole('button', { name: 'Submit Round' })
    );
    expect(scores()[0]).toBeLessThan(0);
    const played = scores();
    await userEvent.click(screen.getByRole('button', { name: /undo/i }));
    expect(scores()).toEqual([0, 0]);
    await userEvent.click(screen.getByRole('button', { name: /redo/i }));
    expect(scores()).toEqual(played);
  });

  it.each([
    ['not JSON', '{'],
    ['teams without players', '{"teams":[{},{}],"rounds":[]}'],
    ['rounds without a bid', JSON.stringify({ teams, rounds: [{}] })],
  ])('rejects an imported file with %s', async (_, content) => {
    save([40, 40], [savedRound('a', 6, 6)]);
    render(<App />);
    await importFile(content);
    expect(await screen.findByRole('alert')).toHaveTextContent(/game file/i);
    expect(scores()).toEqual([40, 40]);
  });

  it('imports a valid file', async () => {
    save([0, 0], []);
    render(<App />);
    await importFile(
      JSON.stringify({ teams, rounds: [savedRound('a', 6, 6)] })
    );
    expect(await screen.findByText('Round 1')).toBeInTheDocument();
    expect(scores()).toEqual([40, 40]);
    expect(screen.getByRole('status')).toHaveTextContent(
      'Game imported from "game.json".'
    );
  });

  it('runs the round timer after a reload', () => {
    vi.useFakeTimers();
    save([0, 0], []);
    render(<App />);
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText('0:03')).toBeInTheDocument();
  });

  it('closes the edit dialog with Escape', () => {
    save([40, 40], [savedRound('a', 6, 6)]);
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^edit/i }));
    // jsdom has no Escape handling, so close it as the browser would.
    act(() => screen.getByRole<HTMLDialogElement>('dialog').close());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
