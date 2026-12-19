export const ROUTES = Object.freeze({
  DASHBOARD: '/',
  ISSUES: '/issues',
  ISSUE_NEW: '/issues/new',
  ISSUE_DETAIL: '/issues/:id',
  LOGIN: '/login',
  REGISTER: '/register',
});

export const STATUS_LIST = Object.freeze([
  { value: 'open', label: 'Open', colorKey: 'open' },
  { value: 'in-progress', label: 'In Progress', colorKey: 'in-progress' },
  { value: 'resolved', label: 'Resolved', colorKey: 'resolved' },
  { value: 'closed', label: 'Closed', colorKey: 'closed' },
]);

export const PRIORITY_LIST = Object.freeze([
  { value: 'low', label: 'Low', colorKey: 'low' },
  { value: 'medium', label: 'Medium', colorKey: 'medium' },
  { value: 'high', label: 'High', colorKey: 'high' },
  { value: 'critical', label: 'Critical', colorKey: 'critical' },
]);
