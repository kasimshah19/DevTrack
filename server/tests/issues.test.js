import { describe, it, expect } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app.js';
import { Issue } from '../src/models/Issue.js';
import { getAuthToken } from './helpers/auth.helper.js';
import { createTestIssue } from './helpers/issue.helper.js';

const validIssue = {
  title: 'Fix login redirect loop',
  description: 'Users get redirected twice when visiting /issues without a valid token.',
};

describe('Issues API', () => {
  describe('POST /api/issues', () => {
    it('1. creates an issue (201) with defaults type=bug, priority=medium, status=open, createdBy=user', async () => {
      const { user, token } = await getAuthToken();

      const res = await request(app)
        .post('/api/issues')
        .set('Authorization', `Bearer ${token}`)
        .send(validIssue);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Issue created successfully');
      expect(res.body.data.issue).toMatchObject({
        title: validIssue.title,
        description: validIssue.description,
        type: 'bug',
        priority: 'medium',
        status: 'open',
        createdBy: { id: user.id, name: user.name, email: user.email },
      });
      expect(res.body.data.issue.createdBy.password).toBeUndefined();
    });

    it('2. rejects missing title/description with 400 and field errors', async () => {
      const { token } = await getAuthToken();

      const res = await request(app)
        .post('/api/issues')
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      const fields = res.body.errors.map((e) => e.field);
      expect(fields).toContain('title');
      expect(fields).toContain('description');
    });

    it('3. rejects attempts to set status or createdBy on create', async () => {
      const { user, token } = await getAuthToken();

      const res = await request(app)
        .post('/api/issues')
        .set('Authorization', `Bearer ${token}`)
        .send({
          ...validIssue,
          status: 'closed',
          createdBy: user.id,
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('4. requires authentication (401 without token)', async () => {
      const res = await request(app).post('/api/issues').send(validIssue);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/issues & GET /api/issues/:id', () => {
    it('5. lists issues with pagination metadata', async () => {
      const { user, token } = await getAuthToken();
      await Promise.all([
        createTestIssue(user.id, { title: 'Issue one' }),
        createTestIssue(user.id, { title: 'Issue two' }),
        createTestIssue(user.id, { title: 'Issue three' }),
      ]);

      const res = await request(app)
        .get('/api/issues?page=1&limit=2')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.items).toHaveLength(2);
      expect(res.body.data.pagination).toEqual({
        page: 1,
        limit: 2,
        total: 3,
        totalPages: 2,
        hasNextPage: true,
        hasPrevPage: false,
      });
    });

    it('6. search by title is case-insensitive', async () => {
      const { user, token } = await getAuthToken();
      await createTestIssue(user.id, { title: 'OAuth Token Refresh Bug' });
      await createTestIssue(user.id, { title: 'Update footer copyright' });

      const res = await request(app)
        .get('/api/issues?search=oauth')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.items).toHaveLength(1);
      expect(res.body.data.items[0].title).toBe('OAuth Token Refresh Bug');
    });

    it('7. search with regex special characters like "(" or ".*" does not crash and matches literally', async () => {
      const { user, token } = await getAuthToken();
      await createTestIssue(user.id, { title: 'Parse error on (foo.*bar)' });
      await createTestIssue(user.id, { title: 'Unrelated layout bug' });

      const res = await request(app)
        .get('/api/issues?search=' + encodeURIComponent('(foo.*'))
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.items).toHaveLength(1);
      expect(res.body.data.items[0].title).toBe('Parse error on (foo.*bar)');
    });

    it('8. filters by status, priority, and type (and combined filters)', async () => {
      const { user, token } = await getAuthToken();
      await createTestIssue(user.id, {
        title: 'Critical open bug',
        status: 'open',
        priority: 'critical',
        type: 'bug',
      });
      await createTestIssue(user.id, {
        title: 'Low resolved task',
        status: 'resolved',
        priority: 'low',
        type: 'task',
      });

      const res = await request(app)
        .get('/api/issues?status=open&priority=critical&type=bug')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.items).toHaveLength(1);
      expect(res.body.data.items[0].title).toBe('Critical open bug');
    });

    it('9. mine=true returns only the current user issues', async () => {
      const owner = await getAuthToken({ email: 'owner@example.com' });
      const other = await getAuthToken({ email: 'other@example.com' });
      await createTestIssue(owner.user.id, { title: 'Owner issue' });
      await createTestIssue(other.user.id, { title: 'Other issue' });

      const res = await request(app)
        .get('/api/issues?mine=true')
        .set('Authorization', `Bearer ${owner.token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.items).toHaveLength(1);
      expect(res.body.data.items[0].title).toBe('Owner issue');
    });

    it('10. sort by priority orders critical first', async () => {
      const { user, token } = await getAuthToken();
      await createTestIssue(user.id, { title: 'Low item', priority: 'low' });
      await createTestIssue(user.id, { title: 'Critical item', priority: 'critical' });
      await createTestIssue(user.id, { title: 'High item', priority: 'high' });
      await createTestIssue(user.id, { title: 'Medium item', priority: 'medium' });

      const res = await request(app)
        .get('/api/issues?sort=priority')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      const priorities = res.body.data.items.map((item) => item.priority);
      expect(priorities).toEqual(['critical', 'high', 'medium', 'low']);
    });

    it('11. get by id returns issue; invalid ObjectId returns 400; unknown id returns 404', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id);

      const okRes = await request(app)
        .get(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(okRes.status).toBe(200);
      expect(okRes.body.data.issue.id).toBe(issue.id);

      const badIdRes = await request(app)
        .get('/api/issues/not-an-object-id')
        .set('Authorization', `Bearer ${token}`);
      expect(badIdRes.status).toBe(400);
      expect(badIdRes.body.success).toBe(false);

      const missingId = new mongoose.Types.ObjectId().toString();
      const notFoundRes = await request(app)
        .get(`/api/issues/${missingId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(notFoundRes.status).toBe(404);
      expect(notFoundRes.body.message).toBe('Issue not found');
    });

    it('11b. handles empty search as no filter and rejects invalid query params (400)', async () => {
      const { user, token } = await getAuthToken();
      await createTestIssue(user.id, { title: 'Visible issue' });

      const emptySearchRes = await request(app)
        .get('/api/issues?search=')
        .set('Authorization', `Bearer ${token}`);
      expect(emptySearchRes.status).toBe(200);
      expect(emptySearchRes.body.data.items).toHaveLength(1);

      const badLimitRes = await request(app)
        .get('/api/issues?limit=100')
        .set('Authorization', `Bearer ${token}`);
      expect(badLimitRes.status).toBe(400);

      const badPriorityRes = await request(app)
        .get('/api/issues?priority=urgent')
        .set('Authorization', `Bearer ${token}`);
      expect(badPriorityRes.status).toBe(400);
    });
  });

  describe('PATCH /api/issues/:id', () => {
    it('12. owner can update title, description, and priority', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id);

      const res = await request(app)
        .patch(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Updated issue title', priority: 'high' });

      expect(res.status).toBe(200);
      expect(res.body.data.issue.title).toBe('Updated issue title');
      expect(res.body.data.issue.priority).toBe('high');
    });

    it('13. another user gets 403 on update', async () => {
      const owner = await getAuthToken({ email: 'owner2@example.com' });
      const other = await getAuthToken({ email: 'other2@example.com' });
      const issue = await createTestIssue(owner.user.id);

      const res = await request(app)
        .patch(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${other.token}`)
        .send({ title: 'Unauthorized edit' });

      expect(res.status).toBe(403);
      expect(res.body.message).toBe('You can only modify your own issues');
    });

    it('14. closed issue cannot be edited (409)', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'closed' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Edit closed issue' });

      expect(res.status).toBe(409);
      expect(res.body.message).toBe('Closed issues cannot be edited');
    });

    it('14b. rejects status mutation on PATCH /api/issues/:id with 400', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'open' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'resolved' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('DELETE /api/issues/:id', () => {
    it('15. owner can delete and issue is removed from the database', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id);

      const res = await request(app)
        .delete(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe('Issue deleted successfully');
      const inDb = await Issue.findById(issue.id);
      expect(inDb).toBeNull();
    });

    it('16. another user gets 403 on delete', async () => {
      const owner = await getAuthToken({ email: 'owner3@example.com' });
      const other = await getAuthToken({ email: 'other3@example.com' });
      const issue = await createTestIssue(owner.user.id);

      const res = await request(app)
        .delete(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${other.token}`);

      expect(res.status).toBe(403);
      expect(res.body.message).toBe('You can only modify your own issues');
    });
  });

  describe('PATCH /api/issues/:id/status', () => {
    it('17. open -> in_progress succeeds', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'open' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'in_progress' });

      expect(res.status).toBe(200);
      expect(res.body.data.issue.status).toBe('in_progress');
    });

    it('18. open -> closed is rejected (409) with a helpful message', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'open' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'closed' });

      expect(res.status).toBe(409);
      expect(res.body.message).toContain('Allowed next status: in_progress');
    });

    it('19. resolving without resolutionNote returns 400 on field resolutionNote', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'in_progress' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'resolved' });

      expect(res.status).toBe(400);
      expect(res.body.errors[0].field).toBe('resolutionNote');
    });

    it('20. resolving with a note sets status resolved, stores note, and sets resolvedAt', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'in_progress' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'resolved', resolutionNote: 'Fixed null check in auth middleware.' });

      expect(res.status).toBe(200);
      expect(res.body.data.issue.status).toBe('resolved');
      expect(res.body.data.issue.resolutionNote).toBe('Fixed null check in auth middleware.');
      expect(res.body.data.issue.resolvedAt).not.toBeNull();
    });

    it('21. resolved -> closed works; closed -> anything is rejected', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, {
        status: 'resolved',
        resolutionNote: 'Resolved note',
        resolvedAt: new Date(),
      });

      const closeRes = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'closed' });
      expect(closeRes.status).toBe(200);
      expect(closeRes.body.data.issue.status).toBe('closed');

      const reopenClosedRes = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'in_progress' });
      expect(reopenClosedRes.status).toBe(409);
    });

    it('22. resolved -> in_progress (reopen) clears resolvedAt and resolutionNote', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, {
        status: 'resolved',
        resolutionNote: 'Initial fix',
        resolvedAt: new Date(),
      });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'in_progress' });

      expect(res.status).toBe(200);
      expect(res.body.data.issue.status).toBe('in_progress');
      expect(res.body.data.issue.resolvedAt).toBeNull();
      expect(res.body.data.issue.resolutionNote).toBeNull();
    });

    it('23. another user cannot change status (403)', async () => {
      const owner = await getAuthToken({ email: 'owner4@example.com' });
      const other = await getAuthToken({ email: 'other4@example.com' });
      const issue = await createTestIssue(owner.user.id, { status: 'open' });

      const res = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${other.token}`)
        .send({ status: 'in_progress' });

      expect(res.status).toBe(403);
      expect(res.body.message).toBe('You can only modify your own issues');
    });

    it('24. rejects same-status transition (400) and whitespace-only resolutionNote (400)', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'in_progress' });

      const sameRes = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'in_progress' });
      expect(sameRes.status).toBe(400);
      expect(sameRes.body.message).toBe('Issue is already in_progress');

      const whitespaceNoteRes = await request(app)
        .patch(`/api/issues/${issue.id}/status`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'resolved', resolutionNote: '   ' });
      expect(whitespaceNoteRes.status).toBe(400);
      expect(whitespaceNoteRes.body.errors[0].field).toBe('resolutionNote');
    });
  });
});
