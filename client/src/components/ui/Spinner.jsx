import { Loader2 } from 'lucide-react';

const SIZES = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
};

/**
 * Animated loading spinner.
 * @param {{ size?: 'sm'|'md'|'lg', className?: string }} props
 */
export default function Spinner({ size = 'md', className = '' }) {
  return (
    <Loader2
      aria-label="Loading"
      className={`animate-spin ${SIZES[size] || SIZES.md} ${className}`}
    />
  );
}
