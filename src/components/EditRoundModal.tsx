import { Bid, Team } from '../types/game';
import BidForm from './BidForm';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface EditRoundModalProps {
  bid: Bid;
  teams: Team[];
  onSave: (bid: Bid) => void;
  onCancel: () => void;
}

export default function EditRoundModal({
  bid,
  teams,
  onSave,
  onCancel,
}: EditRoundModalProps) {
  return (
    <Modal title="Edit Round" onClose={onCancel}>
      <BidForm
        teams={teams}
        initialBid={bid}
        submitLabel="Save Changes"
        onSubmit={onSave}
      >
        <Button size="lg" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
      </BidForm>
    </Modal>
  );
}
