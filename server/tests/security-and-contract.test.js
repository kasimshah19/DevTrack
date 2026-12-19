import { describe, it, expect } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import app from '../src/app.js';
import { User } from '../src/models/User.js';
import { Issue } from '../src/models/Issue.js';
import { getAuthToken } from './helpers/auth.helper.js';
import { createTestIssue } from './helpers/issue.helper.js';

describe('Security, API Contract, and Edge Cases', () => {
  describe('NoSQL Injection & Mass Assignment', () => {
    it('rejects NoSQL operator objects in login email and password with 400', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: { $gt: '' }, password: { $gt: '' } });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Validation failed');
    });

    it('rejects NoSQL operator objects in list query params (e.g. status[$ne]=open) with 400', async () => {
      const { token } = await getAuthToken();

      const res = await request(app)
        .get('/api/issues?status[$ne]=open')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('rejects mass-assignment fields (role, isAdmin, _id, createdBy, resolvedAt) on create and update', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id);

      const createRes = await request(app)
        .post('/api/issues')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Mass assignment test',
          description: 'Ensuring forbidden fields are rejected on create.',
          role: 'admin',
          isAdmin: true,
          _id: new mongoose.Types.ObjectId().toString(),
          resolvedAt: new Date().toISOString(),
        });

      expect(createRes.status).toBe(400);
      expect(createRes.body.success).toBe(false);

      const updateRes = await request(app)
        .patch(`/api/issues/${issue.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Attempted mass assign',
          createdBy: new mongoose.Types.ObjectId().toString(),
          resolvedAt: new Date().toISOString(),
        });

      expect(updateRes.status).toBe(400);
      expect(updateRes.body.success).toBe(false);
    });
  });

  describe('JWT & Rate-Limit Edge Cases', () => {
    it('rejects tokens signed with wrong secret, alg:none, deleted user, and missing Bearer prefix with 401', async () => {
      const { user, token } = await getAuthToken();

      const wrongSecretToken = jwt.sign({ sub: user.id }, 'completely-different-secret-key-1234');
      const wrongSecretRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${wrongSecretToken}`);
      expect(wrongSecretRes.status).toBe(401);
      expect(wrongSecretRes.body).toEqual({ success: false, message: 'Invalid token' });

      const headerB64 = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
      const payloadB64 = Buffer.from(JSON.stringify({ sub: user.id })).toString('base64url');
      const algNoneToken = `${headerB64}.${payloadB64}.`;
      const algNoneRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${algNoneToken}`);
      expect(algNoneRes.status).toBe(401);
      expect(algNoneRes.body).toEqual({ success: false, message: 'Invalid token' });

      const noBearerRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', token);
      expect(noBearerRes.status).toBe(401);
      expect(noBearerRes.body).toEqual({
        success: false,
        message: 'Invalid authorization header format',
      });

      await User.findByIdAndDelete(user.id);
      const deletedUserRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);
      expect(deletedUserRes.status).toBe(401);
      expect(deletedUserRes.body).toEqual({ success: false, message: 'User no longer exists' });
    });

    it('returns 429 on the 21st login attempt when rate limiting is active', async () => {
      process.env.ENABLE_RATE_LIMIT_TEST = 'true';
      try {
        for (let i = 0; i < 20; i += 1) {
          const res = await request(app)
            .post('/api/auth/login')
            .send({ email: 'ratelimit@example.com', password: 'WrongPassword1' });
          expect(res.status).toBe(401);
        }

        const limitedRes = await request(app)
          .post('/api/auth/login')
          .send({ email: 'ratelimit@example.com', password: 'WrongPassword1' });

        expect(limitedRes.status).toBe(429);
        expect(limitedRes.body).toEqual({
          success: false,
          message: 'Too many requests, please try again later',
        });
      } finally {
        delete process.env.ENABLE_RATE_LIMIT_TEST;
      }
    });
  });

  describe('API Contract, Pagination, Trimming, Isolation, and Concurrency', () => {
    it.each([
      { name: '404 unknown route', method: 'get', path: '/api/nonexistent', expectedStatus: 404 },
      { name: '401 missing token', method: 'get', path: '/api/issues', expectedStatus: 401 },
      { name: '400 invalid issue id', method: 'get', path: '/api/issues/bad-id', auth: true, expectedStatus: 400 },
      {
        name: '404 missing issue',
        method: 'get',
        path: `/api/issues/${new mongoose.Types.ObjectId().toString()}`,
        auth: true,
        expectedStatus: 404,
      },
    ])('error response matches standard contract for $name', async ({ method, path, auth, expectedStatus }) => {
      let req = request(app)[method](path);
      if (auth) {
        const { token } = await getAuthToken();
        req = req.set('Authorization', `Bearer ${token}`);
      }
      const res = await req;

      expect(res.status).toBe(expectedStatus);
      expect(res.body.success).toBe(false);
      expect(typeof res.body.message).toBe('string');
      expect(res.body.message.length).toBeGreaterThan(0);
    });

    it('success responses across health, auth, issues, and dashboard match { success: true, message, data }', async () => {
      const healthRes = await request(app).get('/api/health');
      expect(healthRes.body).toMatchObject({ success: true, message: expect.any(String), data: expect.any(Object) });

      const { token } = await getAuthToken();
      const meRes = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
      expect(meRes.body).toMatchObject({ success: true, message: expect.any(String), data: expect.any(Object) });

      const issuesRes = await request(app).get('/api/issues').set('Authorization', `Bearer ${token}`);
      expect(issuesRes.body).toMatchObject({ success: true, message: expect.any(String), data: expect.any(Object) });

      const dashRes = await request(app).get('/api/dashboard/stats').set('Authorization', `Bearer ${token}`);
      expect(dashRes.body).toMatchObject({ success: true, message: expect.any(String), data: expect.any(Object) });
    });

    it('handles pagination beyond last page and rejects limit=0 and limit=1000 with 400', async () => {
      const { user, token } = await getAuthToken();
      await createTestIssue(user.id, { title: 'Only issue' });

      const beyondRes = await request(app)
        .get('/api/issues?page=5&limit=10')
        .set('Authorization', `Bearer ${token}`);
      expect(beyondRes.status).toBe(200);
      expect(beyondRes.body.data.items).toEqual([]);
      expect(beyondRes.body.data.pagination).toEqual({
        page: 5,
        limit: 10,
        total: 1,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: true,
      });

      const zeroLimitRes = await request(app)
        .get('/api/issues?limit=0')
        .set('Authorization', `Bearer ${token}`);
      expect(zeroLimitRes.status).toBe(400);

      const hugeLimitRes = await request(app)
        .get('/api/issues?limit=1000')
        .set('Authorization', `Bearer ${token}`);
      expect(hugeLimitRes.status).toBe(400);
    });

    it('deleting one user issue does not affect other users issues and rejects whitespace-only title', async () => {
      const userA = await getAuthToken({ email: 'iso_a@example.com' });
      const userB = await getAuthToken({ email: 'iso_b@example.com' });
      const issueA = await createTestIssue(userA.user.id, { title: 'User A issue' });
      const issueB = await createTestIssue(userB.user.id, { title: 'User B issue' });

      const spaceTitleRes = await request(app)
        .post('/api/issues')
        .set('Authorization', `Bearer ${userA.token}`)
        .send({ title: '     ', description: 'Valid description with enough chars.' });
      expect(spaceTitleRes.status).toBe(400);

      await request(app)
        .delete(`/api/issues/${issueA.id}`)
        .set('Authorization', `Bearer ${userA.token}`);

      const stillExists = await Issue.findById(issueB.id);
      expect(stillExists).not.toBeNull();
    });

    it('simultaneous status updates do not leave an invalid workflow state', async () => {
      const { user, token } = await getAuthToken();
      const issue = await createTestIssue(user.id, { status: 'open' });

      const [res1, res2] = await Promise.all([
        request(app)
          .patch(`/api/issues/${issue.id}/status`)
          .set('Authorization', `Bearer ${token}`)
          .send({ status: 'in_progress' }),
        request(app)
          .patch(`/api/issues/${issue.id}/status`)
          .set('Authorization', `Bearer ${token}`)
          .send({ status: 'in_progress' }),
      ]);

      expect([res1.status, res2.status].every((s) => s === 200 || s === 400)).toBe(true);
      const updated = await Issue.findById(issue.id);
      expect(updated.status).toBe('in_progress');
    });
  });
});
