import { ButtonHTMLAttributes } from 'react';

const VARIANTS = {
  primary:
    'bg-felt-600 text-white hover:bg-felt-700 dark:bg-felt-500 dark:hover:bg-felt-600',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  secondary:
    'border border-gray-500 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:border-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600',
};

const SIZES = {
  sm: 'min-h-11 min-w-11 px-3 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

export default function Button({
  variant = 'secondary',
  size = 'sm',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}
