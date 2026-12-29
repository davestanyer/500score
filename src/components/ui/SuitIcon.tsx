import { Suit } from '../../types/game';

// Drawn here because suit emoji look different on every device.
const PATHS: Partial<Record<Suit, string>> = {
  '♠️': 'M12 1C9 6 2 9.5 2 14.5A4.9 4.9 0 0 0 10.7 17.5C10.5 20 9.5 21.5 7.5 23H16.5C14.5 21.5 13.5 20 13.3 17.5A4.9 4.9 0 0 0 22 14.5C22 9.5 15 6 12 1Z',
  '♣️': 'M12 1A5 5 0 0 0 7.9 8.9A5 5 0 1 0 10.7 16.5C10.5 19.5 9.5 21.5 7.5 23H16.5C14.5 21.5 13.5 19.5 13.3 16.5A5 5 0 1 0 16.1 8.9A5 5 0 0 0 12 1Z',
  '♦️': 'M12 1L21 12L12 23L3 12Z',
  '♥️': 'M12 22.5C9 17.5 1.5 13.5 1.5 7.5A5.5 5.5 0 0 1 12 5A5.5 5.5 0 0 1 22.5 7.5C22.5 13.5 15 17.5 12 22.5Z',
};

interface SuitIconProps {
  suit: Suit;
  /** Uses the surrounding text colour instead of red. */
  plain?: boolean;
  className?: string;
}

/** Bids without a suit, such as a Misere, draw nothing. */
export default function SuitIcon({
  suit,
  plain = false,
  className = '',
}: SuitIconProps) {
  const path = PATHS[suit];
  const isRed = suit === '♦️' || suit === '♥️';
  if (!path) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${isRed && !plain ? 'text-suit' : ''} ${className}`}
    >
      <path d={path} />
    </svg>
  );
}
