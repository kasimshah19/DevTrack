import { Bug, CheckSquare } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import { TYPE_META } from '../../utils/constants.js';

/**
 * Displays an issue's type (Bug or Task) with its icon.
 * @param {{ type: 'bug'|'task' }} props
 */
export default function TypeBadge({ type }) {
  const meta = TYPE_META[type] || { label: type, colorKey: 'neutral' };
  const Icon = type === 'task' ? CheckSquare : Bug;

  return (
    <Badge variant={meta.colorKey}>
      <Icon className="h-3 w-3" />
      {meta.label}
    </Badge>
  );
}
