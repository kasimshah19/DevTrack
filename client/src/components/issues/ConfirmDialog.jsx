import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';

/**
 * Reusable confirmation dialog supporting danger and primary actions.
 * @param {{ open: boolean, title: string, description: string, confirmLabel?: string, variant?: 'primary'|'danger', loading?: boolean, onClose: () => void, onConfirm: () => void }} props
 */
export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  variant = 'danger',
  loading = false,
  onClose,
  onConfirm,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description}>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant={variant} loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
