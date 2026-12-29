import { ButtonHTMLAttributes } from 'react';

const VARIANTS = {
  primary: 'bg-gold text-coal hover:bg-gold-light',
  danger: 'bg-danger text-coal hover:bg-danger-light',
  secondary: 'bg-paper text-ink hover:bg-gold hover:text-coal',
};

const SIZES = {
  sm: 'min-h-11 min-w-11 px-3 text-sm font-bold',
  lg: 'display min-h-14 px-4 text-base sm:text-lg',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

/** Presses down onto its shadow. */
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
      className={`inline-flex items-center justify-center gap-2 border-3 shadow-hard-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}
