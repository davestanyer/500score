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
      className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto border-3 bg-paper p-0 text-ink shadow-hard-lg backdrop:bg-coal/70"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-3 bg-paper p-3 sm:px-5">
        <h2
          id={titleId}
          className="display text-balance text-xl leading-tight sm:text-3xl"
        >
          {title}
        </h2>
        <Button aria-label="Close" onClick={onClose}>
          <X aria-hidden="true" className="h-5 w-5" strokeWidth={3} />
        </Button>
      </div>
      <div className="p-3 sm:p-5">{children}</div>
    </dialog>
  );
}
