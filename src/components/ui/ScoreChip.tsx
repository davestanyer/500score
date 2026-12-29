/** The points a team gains or loses in one round. */
export default function ScoreChip({ score }: { score: number }) {
  const color = score > 0 ? 'bg-mint' : score < 0 ? 'bg-danger' : 'bg-sunk';

  return (
    <span
      className={`score inline-block border-3 px-2 py-1 text-2xl ${color} ${
        score === 0 ? 'text-ink' : 'text-coal'
      }`}
    >
      {score > 0 && '+'}
      {score}
    </span>
  );
}
