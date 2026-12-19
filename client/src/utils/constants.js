export const ROUTES = Object.freeze({
  HOME: '/',
  DASHBOARD: '/dashboard',
  ISSUES: '/issues',
  ISSUE_NEW: '/issues/new',
  ISSUE_DETAIL: '/issues/:id',
  ISSUE_EDIT: '/issues/:id/edit',
  LOGIN: '/login',
  REGISTER: '/register',
});

export const STATUS_LIST = Object.freeze([
  { value: 'open', label: 'Open', colorKey: 'open' },
  { value: 'in_progress', label: 'In Progress', colorKey: 'in_progress' },
  { value: 'resolved', label: 'Resolved', colorKey: 'resolved' },
  { value: 'closed', label: 'Closed', colorKey: 'closed' },
]);

export const PRIORITY_LIST = Object.freeze([
  { value: 'low', label: 'Low', colorKey: 'low', dotClass: 'bg-slate-400', accentClass: 'border-l-slate-400' },
  { value: 'medium', label: 'Medium', colorKey: 'medium', dotClass: 'bg-sky-500', accentClass: 'border-l-sky-500' },
  { value: 'high', label: 'High', colorKey: 'high', dotClass: 'bg-amber-500', accentClass: 'border-l-amber-500' },
  { value: 'critical', label: 'Critical', colorKey: 'critical', dotClass: 'bg-red-500', accentClass: 'border-l-red-500' },
]);

export const TYPE_LIST = Object.freeze([
  { value: 'bug', label: 'Bug', colorKey: 'danger' },
  { value: 'task', label: 'Task', colorKey: 'info' },
]);

export const SORT_OPTIONS = Object.freeze([
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'priority', label: 'Highest priority' },
]);

// Mirror of backend workflow transitions for UI buttons; the server remains the authoritative source.
export const ALLOWED_TRANSITIONS = Object.freeze({
  open: ['in_progress'],
  in_progress: ['resolved'],
  resolved: ['closed', 'in_progress'],
  closed: [],
});

export const STATUS_LABELS = Object.freeze(
  Object.fromEntries(STATUS_LIST.map((item) => [item.value, item.label]))
);

export const PRIORITY_META = Object.freeze(
  Object.fromEntries(PRIORITY_LIST.map((item) => [item.value, item]))
);

export const TYPE_META = Object.freeze(
  Object.fromEntries(TYPE_LIST.map((item) => [item.value, item]))
);
