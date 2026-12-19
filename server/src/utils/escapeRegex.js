// Escapes special RegExp metacharacters so user search input is matched as literal text.
export function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
