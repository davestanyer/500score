import { useEffect, useState } from 'react';

const formatTime = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

/** Counts up from the moment it is mounted. */
export default function RoundTimer() {
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(startedAt);

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm font-bold">
      <span className="sr-only sm:not-sr-only">Round Time</span>
      <span className="score text-3xl">{formatTime(now - startedAt)}</span>
    </div>
  );
}
