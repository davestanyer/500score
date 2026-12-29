import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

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
    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300">
      <Clock aria-hidden="true" className="h-4 w-4" />
      Round Time
      <span className="text-base font-bold tabular-nums text-gray-900 dark:text-white">
        {formatTime(now - startedAt)}
      </span>
    </div>
  );
}
