export const ISSUE_TYPES = ['bug', 'task'];

export const ISSUE_PRIORITIES = ['low', 'medium', 'high', 'critical'];

export const ISSUE_STATUSES = ['open', 'in_progress', 'resolved', 'closed'];

export const ALLOWED_TRANSITIONS = Object.freeze({
  open: ['in_progress'],
  in_progress: ['resolved'],
  resolved: ['closed', 'in_progress'],
  closed: [],
});

export const PRIORITY_RANK = Object.freeze({
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
});
