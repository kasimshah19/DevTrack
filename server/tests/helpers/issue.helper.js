import { Issue } from '../../src/models/Issue.js';

export async function createTestIssue(userId, overrides = {}) {
  return Issue.create({
    title: 'Sample bug in login form',
    description: 'Detailed description of the sample issue for testing.',
    type: 'bug',
    priority: 'medium',
    status: 'open',
    createdBy: userId,
    ...overrides,
  });
}
