const relativeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const absoluteFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const TIME_DIVISIONS = [
  { amount: 60, name: 'seconds' },
  { amount: 60, name: 'minutes' },
  { amount: 24, name: 'hours' },
  { amount: 7, name: 'days' },
  { amount: 4.34524, name: 'weeks' },
  { amount: 12, name: 'months' },
  { amount: Number.POSITIVE_INFINITY, name: 'years' },
];

export function formatRelativeTime(dateInput) {
  if (!dateInput) return '--';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '--';

  let duration = (date.getTime() - Date.now()) / 1000;
  for (const division of TIME_DIVISIONS) {
    if (Math.abs(duration) < division.amount) {
      return relativeFormatter.format(Math.round(duration), division.name);
    }
    duration /= division.amount;
  }
  return '--';
}

export function formatAbsoluteDate(dateInput) {
  if (!dateInput) return '--';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '--';
  return absoluteFormatter.format(date);
}
