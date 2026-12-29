import { ButtonHTMLAttributes } from 'react';

interface OptionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean;
}

/** One choice in a set, such as a suit or a level. */
export default function OptionButton({
  selected,
  className = '',
  ...props
}: OptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`min-h-11 border-3 font-bold disabled:pointer-events-none disabled:opacity-50 ${
        selected
          ? 'bg-ink text-paper'
          : 'bg-paper text-ink hover:bg-gold hover:text-coal'
      } ${className}`}
      {...props}
    />
  );
}
