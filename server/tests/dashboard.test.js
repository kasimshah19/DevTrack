import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { getAuthToken } from './helpers/auth.helper.js';
import { createTestIssue } from './helpers/issue.helper.js';

describe('Dashboard API (GET /api/dashboard/stats)', () => {
  it('1. requires authentication (401 without token)', async () => {
    const res = await request(app).get('/api/dashboard/stats');

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('2. returns all zeros (no NaN, resolutionRate 0) when there are no issues', async () => {
    const { token } = await getAuthToken();

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Dashboard statistics loaded');
    expect(res.body.data).toMatchObject({
      scope: 'all',
      totals: {
        total: 0,
        open: 0,
        inProgress: 0,
        resolved: 0,
        closed: 0,
        resolvedThisWeek: 0,
        resolutionRate: 0,
      },
      byStatus: { open: 0, in_progress: 0, resolved: 0, closed: 0 },
      byPriority: { low: 0, medium: 0, high: 0, critical: 0 },
      byType: { bug: 0, task: 0 },
      recentIssues: [],
    });
    expect(res.body.data.generatedAt).toBeDefined();
  });

  it('3. totals.total equals the number of issues created', async () => {
    const { user, token } = await getAuthToken();
    await Promise.all([
      createTestIssue(user.id, { title: 'Issue 1' }),
      createTestIssue(user.id, { title: 'Issue 2' }),
      createTestIssue(user.id, { title: 'Issue 3' }),
    ]);

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.totals.total).toBe(3);
  });

  it('4. byStatus counts are correct after moving issues through the workflow', async () => {
    const { user, token } = await getAuthToken();
    const issueRes = await request(app)
      .post('/api/issues')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Workflow test issue',
        description: 'Moving through open -> in_progress -> resolved.',
      });
    const issueId = issueRes.body.data.issue.id;

    await request(app)
      .patch(`/api/issues/${issueId}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'in_progress' });
    await request(app)
      .patch(`/api/issues/${issueId}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'resolved', resolutionNote: 'Fixed cleanly.' });

    await createTestIssue(user.id, { title: 'Still open issue', status: 'open' });

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.byStatus).toEqual({
      open: 1,
      in_progress: 0,
      resolved: 1,
      closed: 0,
    });
  });

  it('5. byPriority and byType counts are correct and zero-filled for missing groups', async () => {
    const { user, token } = await getAuthToken();
    await Promise.all([
      createTestIssue(user.id, { priority: 'critical', type: 'bug' }),
      createTestIssue(user.id, { priority: 'critical', type: 'bug' }),
      createTestIssue(user.id, { priority: 'low', type: 'task' }),
    ]);

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.byPriority).toEqual({
      low: 1,
      medium: 0,
      high: 0,
      critical: 2,
    });
    expect(res.body.data.byType).toEqual({
      bug: 2,
      task: 1,
    });
  });

  it('6. open / inProgress / resolved / closed in totals match byStatus', async () => {
    const { user, token } = await getAuthToken();
    await Promise.all([
      createTestIssue(user.id, { status: 'open' }),
      createTestIssue(user.id, { status: 'in_progress' }),
      createTestIssue(user.id, { status: 'in_progress' }),
      createTestIssue(user.id, { status: 'resolved', resolvedAt: new Date() }),
      createTestIssue(user.id, { status: 'closed' }),
    ]);

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    const { totals, byStatus } = res.body.data;
    expect(totals.open).toBe(byStatus.open);
    expect(totals.inProgress).toBe(byStatus.in_progress);
    expect(totals.resolved).toBe(byStatus.resolved);
    expect(totals.closed).toBe(byStatus.closed);
    expect(totals).toMatchObject({
      total: 5,
      open: 1,
      inProgress: 2,
      resolved: 1,
      closed: 1,
    });
  });

  it('7. scope=mine returns only the current user counts while scope=all returns everyone', async () => {
    const userA = await getAuthToken({ email: 'dash_a@example.com' });
    const userB = await getAuthToken({ email: 'dash_b@example.com' });

    await createTestIssue(userA.user.id, { title: 'User A issue' });
    await createTestIssue(userB.user.id, { title: 'User B issue 1' });
    await createTestIssue(userB.user.id, { title: 'User B issue 2' });

    const mineRes = await request(app)
      .get('/api/dashboard/stats?scope=mine')
      .set('Authorization', `Bearer ${userA.token}`);
    expect(mineRes.status).toBe(200);
    expect(mineRes.body.data.scope).toBe('mine');
    expect(mineRes.body.data.totals.total).toBe(1);

    const allRes = await request(app)
      .get('/api/dashboard/stats?scope=all')
      .set('Authorization', `Bearer ${userA.token}`);
    expect(allRes.status).toBe(200);
    expect(allRes.body.data.scope).toBe('all');
    expect(allRes.body.data.totals.total).toBe(3);
  });

  it('8. invalid scope returns 400 in the standard error format', async () => {
    const { token } = await getAuthToken();

    const res = await request(app)
      .get('/api/dashboard/stats?scope=team')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Validation failed');
    expect(res.body.errors[0].field).toBe('scope');
  });

  it('9. recentIssues returns max 5, newest first, with createdBy containing only id and name', async () => {
    const { user, token } = await getAuthToken({ name: 'Recent Author', email: 'secret@example.com' });

    for (let i = 1; i <= 7; i += 1) {
      await createTestIssue(user.id, {
        title: `Issue #${i}`,
        createdAt: new Date(Date.now() + i * 1000),
      });
    }

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    const { recentIssues } = res.body.data;
    expect(recentIssues).toHaveLength(5);
    expect(recentIssues[0].title).toBe('Issue #7');
    expect(recentIssues[4].title).toBe('Issue #3');
    expect(recentIssues[0].createdBy).toEqual({
      id: user.id,
      name: 'Recent Author',
    });
    expect(recentIssues[0].createdBy.email).toBeUndefined();
    expect(recentIssues[0].createdBy.password).toBeUndefined();
  });

  it('10. resolvedThisWeek counts freshly resolved issues and ignores those older than 7 days', async () => {
    const { user, token } = await getAuthToken();
    const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);

    await createTestIssue(user.id, {
      title: 'Freshly resolved',
      status: 'resolved',
      resolvedAt: new Date(),
    });
    await createTestIssue(user.id, {
      title: 'Old resolved',
      status: 'resolved',
      resolvedAt: tenDaysAgo,
    });

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.totals.resolvedThisWeek).toBe(1);
  });

  it('11. resolutionRate is calculated correctly (1 resolved + 1 closed out of 4 = 50)', async () => {
    const { user, token } = await getAuthToken();
    await Promise.all([
      createTestIssue(user.id, { status: 'open' }),
      createTestIssue(user.id, { status: 'in_progress' }),
      createTestIssue(user.id, { status: 'resolved', resolvedAt: new Date() }),
      createTestIssue(user.id, { status: 'closed' }),
    ]);

    const res = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.totals.resolutionRate).toBe(50);
  });
});
