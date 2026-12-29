import { ReactNode } from 'react';

interface CardProps {
  title: string;
  /** Shown at the right of the title bar. */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Card({
  title,
  aside,
  children,
  className = '',
}: CardProps) {
  return (
    <section
      className={`min-w-0 border-3 bg-paper text-ink shadow-hard ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b-3 px-3 py-3 sm:px-5 sm:py-4">
        <h2 className="display text-2xl leading-none sm:text-4xl">{title}</h2>
        {aside}
      </div>
      <div className="p-3 sm:p-5">{children}</div>
    </section>
  );
}
