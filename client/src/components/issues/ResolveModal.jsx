import { useEffect, useState } from 'react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import Textarea from '../ui/Textarea.jsx';

/**
 * Modal requiring a resolution note before transitioning an issue to Resolved.
 * @param {{ open: boolean, loading?: boolean, onClose: () => void, onConfirm: (note: string) => void }} props
 */
export default function ResolveModal({ open, loading = false, onClose, onConfirm }) {
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setNote('');
      setError('');
    }
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) {
      setError('Resolution note is required when resolving an issue');
      return;
    }
    onConfirm(trimmed);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Resolve issue"
      description="Provide a concise summary of the fix or resolution before marking this issue as resolved."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          label="Resolution Note"
          name="resolutionNote"
          rows={4}
          placeholder="e.g., Added null check in auth middleware and verified with integration tests."
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            if (error) setError('');
          }}
          error={error}
        />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {loading ? 'Resolving...' : 'Confirm Resolve'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
