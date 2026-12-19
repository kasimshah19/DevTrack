import { describe, it, expect } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../src/app.js';
import { env } from '../src/config/env.js';
import { User } from '../src/models/User.js';
import { createTestUser, getAuthToken } from './helpers/auth.helper.js';

const validPayload = {
  name: 'Kasim Shah',
  email: 'kasim@example.com',
  password: 'Password1',
};

describe('Authentication API', () => {
  describe('POST /api/auth/register', () => {
    it('registers a new user, returns 201, token present, and omits password', async () => {
      const res = await request(app).post('/api/auth/register').send(validPayload);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Account created successfully');
      expect(res.body.data.token).toBeDefined();
      expect(res.body.data.user.email).toBe(validPayload.email);
      expect(res.body.data.user.id).toBeDefined();
      expect(res.body.data.user.password).toBeUndefined();
    });

    it('stores password hashed in the database (not plain text)', async () => {
      await request(app).post('/api/auth/register').send(validPayload);
      const saved = await User.findOne({ email: validPayload.email }).select('+password');

      expect(saved).not.toBeNull();
      expect(saved.password).not.toBe(validPayload.password);
      expect(saved.password.startsWith('$2')).toBe(true);
    });

    it('rejects duplicate email with 409', async () => {
      await request(app).post('/api/auth/register').send(validPayload);
      const res = await request(app).post('/api/auth/register').send(validPayload);

      expect(res.status).toBe(409);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Email is already registered');
    });

    it('rejects invalid email, short password, and missing name with 400 and field errors', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ email: 'bad-email', password: '123' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Validation failed');
      expect(Array.isArray(res.body.errors)).toBe(true);
      const fields = res.body.errors.map((e) => e.field);
      expect(fields).toContain('name');
      expect(fields).toContain('email');
      expect(fields).toContain('password');
    });

    it('rejects boundary-exceeding name (51 chars) and password (73 chars) with 400', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'a'.repeat(51),
          email: 'boundary@example.com',
          password: `${'a'.repeat(72)}1`,
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      const fields = res.body.errors.map((e) => e.field);
      expect(fields).toContain('name');
      expect(fields).toContain('password');
    });

    it('handles concurrent duplicate email registrations cleanly with 409', async () => {
      await User.init();
      const [resA, resB] = await Promise.all([
        request(app).post('/api/auth/register').send(validPayload),
        request(app).post('/api/auth/register').send(validPayload),
      ]);

      const statuses = [resA.status, resB.status].sort((a, b) => a - b);
      expect(statuses).toEqual([201, 409]);
    });
  });

  describe('POST /api/auth/login', () => {
    it('logs in with correct credentials and returns a token', async () => {
      await createTestUser(validPayload);
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: validPayload.email, password: validPayload.password });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Logged in successfully');
      expect(res.body.data.token).toBeDefined();
      expect(res.body.data.user.email).toBe(validPayload.email);
      expect(res.body.data.user.password).toBeUndefined();
    });

    it('rejects wrong password with 401', async () => {
      await createTestUser(validPayload);
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: validPayload.email, password: 'WrongPassword1' });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid email or password');
    });

    it('rejects unknown email with 401 and the same message as wrong password', async () => {
      await createTestUser(validPayload);
      const wrongPassRes = await request(app)
        .post('/api/auth/login')
        .send({ email: validPayload.email, password: 'WrongPassword1' });
      const unknownEmailRes = await request(app)
        .post('/api/auth/login')
        .send({ email: 'nobody@example.com', password: validPayload.password });

      expect(unknownEmailRes.status).toBe(401);
      expect(unknownEmailRes.body.message).toBe(wrongPassRes.body.message);
    });

    it('supports case-insensitive email login', async () => {
      await createTestUser(validPayload);
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'KASIM@EXAMPLE.COM', password: validPayload.password });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(validPayload.email);
    });

    it('rejects empty password or non-string login payload with 400', async () => {
      const emptyRes = await request(app)
        .post('/api/auth/login')
        .send({ email: validPayload.email, password: '' });
      expect(emptyRes.status).toBe(400);
      expect(emptyRes.body.success).toBe(false);

      const typeRes = await request(app)
        .post('/api/auth/login')
        .send({ email: 12345, password: 'Password1' });
      expect(typeRes.status).toBe(400);
      expect(typeRes.body.success).toBe(false);
    });
  });

  describe('GET /api/auth/me', () => {
    it('returns current user with a valid token', async () => {
      const { user, token } = await getAuthToken(validPayload);
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.id).toBe(user.id);
      expect(res.body.data.user.email).toBe(validPayload.email);
      expect(res.body.data.user.password).toBeUndefined();
    });

    it('returns 401 without a token', async () => {
      const res = await request(app).get('/api/auth/me');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('returns 401 with an invalid/tampered token', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid.tampered.token');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid token');
    });

    it('returns 401 with an expired token', async () => {
      const user = await createTestUser(validPayload);
      const expiredToken = jwt.sign({ sub: user._id.toString() }, env.JWT_SECRET, {
        expiresIn: '-10s',
      });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${expiredToken}`);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Session expired, please log in again');
    });

    it('returns 401 for malformed Authorization headers', async () => {
      const basicRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Basic abc123');
      expect(basicRes.status).toBe(401);
      expect(basicRes.body.message).toBe('Invalid authorization header format');

      const missingTokenRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer');
      expect(missingTokenRes.status).toBe(401);
      expect(missingTokenRes.body.message).toBe('Invalid authorization header format');
    });

    it('returns 401 when the token belongs to a deleted user', async () => {
      const { user, token } = await getAuthToken(validPayload);
      await User.findByIdAndDelete(user.id);

      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('User no longer exists');
    });
  });
});
