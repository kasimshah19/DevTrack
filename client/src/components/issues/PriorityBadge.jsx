import Badge from '../ui/Badge.jsx';
import { PRIORITY_META } from '../../utils/constants.js';

/**
 * Displays an issue's priority with a colored dot indicator.
 * @param {{ priority: 'low'|'medium'|'high'|'critical' }} props
 */
export default function PriorityBadge({ priority }) {
  const meta = PRIORITY_META[priority] || { label: priority, dotClass: 'bg-slate-400' };

  return (
    <Badge variant={priority}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </Badge>
  );
}
