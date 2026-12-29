import { ReactNode, useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Uses the native dialog element, which traps focus, closes on Escape and
 * returns focus to the button that opened it.
 */
export default function Modal({ title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={() => {
        // Ignore the close event from an effect that has already reopened it.
        if (!ref.current?.open) onClose();
      }}
      className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-gray-200 bg-white p-4 text-gray-900 shadow-2xl backdrop:bg-black/60 sm:p-8 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id={titleId} className="text-balance text-xl font-bold sm:text-2xl">
          {title}
        </h2>
        <Button aria-label="Close" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>
      {children}
    </dialog>
  );
}
