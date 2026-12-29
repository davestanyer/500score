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
      className={`min-h-11 rounded-lg border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
        selected
          ? 'border-felt-600 bg-felt-600 text-white dark:border-felt-300 dark:bg-felt-500'
          : 'border-gray-500 bg-gray-50 text-gray-700 hover:bg-gray-200 dark:border-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600'
      } ${className}`}
      {...props}
    />
  );
}
