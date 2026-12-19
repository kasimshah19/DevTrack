import mongoose from 'mongoose';
import { env } from '../src/config/env.js';
import { PRIORITY_RANK } from '../src/constants/issue.constants.js';
import { User } from '../src/models/User.js';
import { Issue } from '../src/models/Issue.js';

if (env.NODE_ENV === 'production') {
  console.error('Refusing to run demo seed script in production environment.');
  process.exit(1);
}

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

const DEMO_USERS = [
  { name: 'Demo One', email: 'demo1@devtrack.com', password: 'Demo1234' },
  { name: 'Demo Two', email: 'demo2@devtrack.com', password: 'Demo1234' },
];

const SEED_ISSUES = [
  { title: 'OAuth callback fails with trailing slash', type: 'bug', priority: 'critical', status: 'open', days: 1, owner: 0 },
  { title: 'Memory leak in WebSocket reconnect loop', type: 'bug', priority: 'critical', status: 'in_progress', days: 2, owner: 1 },
  { title: 'Add keyboard shortcut for New Issue modal', type: 'task', priority: 'low', status: 'open', days: 3, owner: 0 },
  { title: 'Fix regex crash on (paren) search queries', type: 'bug', priority: 'high', status: 'resolved', days: 2, resolvedDays: 1, note: 'Escaped RegExp metacharacters in escapeRegex helper.', owner: 0 },
  { title: 'Migrate session storage keys to v2 namespace', type: 'task', priority: 'medium', status: 'closed', days: 14, resolvedDays: 10, note: 'Completed migration and verified backward compatibility.', owner: 1 },
  { title: 'Dark mode flash on initial page load', type: 'bug', priority: 'high', status: 'resolved', days: 5, resolvedDays: 3, note: 'Added blocking inline color-scheme script in index.html.', owner: 0 },
  { title: 'Implement pagination controls on Issues list', type: 'task', priority: 'medium', status: 'closed', days: 16, resolvedDays: 12, note: 'Added Previous/Next controls and page metadata.', owner: 0 },
  { title: '500 error when uploading 15KB JSON payload', type: 'bug', priority: 'high', status: 'resolved', days: 4, resolvedDays: 2, note: 'Handled entity.too.large with 413 status in errorHandler.', owner: 1 },
  { title: 'Refactor dashboard $facet aggregation pipeline', type: 'task', priority: 'medium', status: 'in_progress', days: 3, owner: 0 },
  { title: 'Tooltip clipped inside overflow-hidden card', type: 'bug', priority: 'low', status: 'open', days: 6, owner: 1 },
  { title: 'Rate limiter returns HTML instead of JSON', type: 'bug', priority: 'high', status: 'open', days: 2, owner: 0 },
  { title: 'Document API endpoints in README', type: 'task', priority: 'low', status: 'resolved', days: 9, resolvedDays: 4, note: 'Updated README with all 11 endpoints and examples.', owner: 1 },
  { title: 'Duplicate email registration returns 500', type: 'bug', priority: 'critical', status: 'closed', days: 15, resolvedDays: 11, note: 'Mapped Mongo duplicate key 11000 to 409 Conflict.', owner: 0 },
  { title: 'Add focus trap to ResolveModal dialog', type: 'task', priority: 'medium', status: 'in_progress', days: 4, owner: 1 },
  { title: 'Safari flex-wrap gap issue in filter toolbar', type: 'bug', priority: 'medium', status: 'open', days: 7, owner: 0 },
  { title: 'Support case-insensitive email login', type: 'task', priority: 'medium', status: 'closed', days: 12, resolvedDays: 9, note: 'Lowercased email in Zod validator and Mongoose schema.', owner: 1 },
  { title: 'Spinner keeps spinning on expired JWT', type: 'bug', priority: 'critical', status: 'open', days: 1, owner: 1 },
  { title: 'Add empty state illustration for new users', type: 'task', priority: 'low', status: 'in_progress', days: 5, owner: 0 },
  { title: 'CORS preflight blocked for PATCH requests', type: 'bug', priority: 'high', status: 'resolved', days: 6, resolvedDays: 1, note: 'Configured cors origin from CLIENT_URL.', owner: 0 },
  { title: 'Audit mobile tap targets at 360px width', type: 'task', priority: 'medium', status: 'open', days: 8, owner: 1 },
  { title: 'Search input loses focus after debounce', type: 'bug', priority: 'high', status: 'in_progress', days: 2, owner: 0 },
  { title: 'Add MongoDB index on resolvedAt field', type: 'task', priority: 'medium', status: 'closed', days: 11, resolvedDays: 8, note: 'Added descending index on resolvedAt.', owner: 1 },
  { title: 'Stale filter results when switching tabs fast', type: 'bug', priority: 'high', status: 'open', days: 3, owner: 1 },
  { title: 'Export issues list as CSV (.*future*)', type: 'task', priority: 'low', status: 'open', days: 10, owner: 0 },
  { title: 'Invalid ObjectId throws CastError 500', type: 'bug', priority: 'medium', status: 'resolved', days: 13, resolvedDays: 9, note: 'Validated ObjectId params with idParamSchema.', owner: 1 },
];

async function upsertDemoUser(userData) {
  let user = await User.findOne({ email: userData.email });
  if (!user) {
    user = await User.create(userData);
  }
  return user;
}

async function seed() {
  await mongoose.connect(env.MONGODB_URI);
  console.log(`Connected to MongoDB: ${mongoose.connection.host}`);

  const users = [];
  for (const userData of DEMO_USERS) {
    users.push(await upsertDemoUser(userData));
  }

  const ownerIds = users.map((u) => u._id);
  await Issue.deleteMany({ createdBy: { $in: ownerIds } });

  const docs = SEED_ISSUES.map((item) => {
    const createdAt = daysAgo(item.days);
    const resolvedAt = item.resolvedDays ? daysAgo(item.resolvedDays) : null;
    return {
      title: item.title,
      description: `${item.title}. Seeded demo issue for DevTrack QA and walkthroughs.`,
      type: item.type,
      priority: item.priority,
      priorityRank: PRIORITY_RANK[item.priority],
      status: item.status,
      resolutionNote: item.note || null,
      resolvedAt,
      createdBy: users[item.owner]._id,
      createdAt,
      updatedAt: resolvedAt || createdAt,
    };
  });

  await Issue.insertMany(docs);
  console.log(`Seeded ${users.length} demo users and ${docs.length} issues.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
