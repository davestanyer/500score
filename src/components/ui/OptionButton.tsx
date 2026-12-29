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
      className={`min-h-11 rounded-xl border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
        selected
          ? 'border-indigo-600 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
          : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600'
      } ${className}`}
      {...props}
    />
  );
}
