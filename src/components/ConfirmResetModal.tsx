import Button from './ui/Button';
import Modal from './ui/Modal';

interface ConfirmResetModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmResetModal({
  onConfirm,
  onCancel,
}: ConfirmResetModalProps) {
  return (
    <Modal title="Every sunset is an opportunity to reset" onClose={onCancel}>
      <p className="mb-6 text-gray-600 dark:text-gray-300">
        Are you sure you want to reset the game? This action cannot be undone.
      </p>
      <div className="flex gap-3">
        <Button size="lg" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="danger"
          size="lg"
          className="flex-1"
          onClick={onConfirm}
        >
          Reset Game
        </Button>
      </div>
    </Modal>
  );
}
