import Badge from '../ui/Badge.jsx';
import { STATUS_LABELS } from '../../utils/constants.js';

/**
 * Displays an issue's workflow status with a semantic color badge.
 * @param {{ status: 'open'|'in_progress'|'resolved'|'closed' }} props
 */
export default function StatusBadge({ status }) {
  return <Badge variant={status}>{STATUS_LABELS[status] || status}</Badge>;
}
