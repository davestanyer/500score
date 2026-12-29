import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <section
      className={`rounded-2xl border border-gray-200 bg-white p-3 shadow-lg sm:p-6 dark:border-gray-700 dark:bg-gray-800 ${className}`}
    >
      {children}
    </section>
  );
}
