function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const SIZE_CLASSES = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-7 w-7 text-xs',
  lg: 'h-8 w-8 text-xs',
};

/**
 * Gradient initials avatar for displaying issue creators and current users.
 * @param {{ name?: string, size?: 'sm'|'md'|'lg' }} props
 */
export default function UserAvatar({ name = '', size = 'sm' }) {
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 font-semibold text-white ${SIZE_CLASSES[size] || SIZE_CLASSES.sm}`}
    >
      {getInitials(name)}
    </span>
  );
}
