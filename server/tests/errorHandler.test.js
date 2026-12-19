import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { z } from 'zod';
import app from '../src/app.js';
import { errorHandler } from '../src/middleware/errorHandler.js';
import { AppError } from '../src/utils/AppError.js';

function createMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

describe('Global Error Handler', () => {
  it('returns 400 in standard format for malformed JSON body', async () => {
    const res = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{"broken": ');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      success: false,
      message: 'Invalid JSON payload',
    });
  });

  it('returns 413 in standard format for oversized body', async () => {
    const oversized = JSON.stringify({ data: 'x'.repeat(15 * 1024) });
    const res = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send(oversized);

    expect(res.status).toBe(413);
    expect(res.body).toEqual({
      success: false,
      message: 'Request payload too large',
    });
  });

  it('formats Zod validation errors as 400 with field details', () => {
    const schema = z.object({ email: z.string().email('Invalid email') });
    const parsed = schema.safeParse({ email: 'bad' });
    const res = createMockRes();

    errorHandler(parsed.error, {}, res, vi.fn());

    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'email', message: 'Invalid email' }],
    });
  });

  it('formats AppError, CastError, duplicate key (409), and unknown errors (500)', () => {
    const resApp = createMockRes();
    errorHandler(new AppError('Forbidden', 403), {}, resApp, vi.fn());
    expect(resApp.statusCode).toBe(403);
    expect(resApp.body).toEqual({ success: false, message: 'Forbidden' });

    const resCast = createMockRes();
    errorHandler({ name: 'CastError', path: 'id' }, {}, resCast, vi.fn());
    expect(resCast.statusCode).toBe(400);
    expect(resCast.body).toEqual({ success: false, message: 'Invalid id' });

    const resDup = createMockRes();
    errorHandler({ code: 11000, keyValue: { email: 'a@b.com' } }, {}, resDup, vi.fn());
    expect(resDup.statusCode).toBe(409);
    expect(resDup.body).toEqual({
      success: false,
      message: 'Duplicate value for email',
      errors: [{ field: 'email', message: 'email already exists' }],
    });

    const resUnknown = createMockRes();
    errorHandler(new Error('Database secret detail'), {}, resUnknown, vi.fn());
    expect(resUnknown.statusCode).toBe(500);
    expect(resUnknown.body).toEqual({ success: false, message: 'Internal server error' });
    expect(resUnknown.body.stack).toBeUndefined();
  });

  it('formats JWT errors (JsonWebTokenError and TokenExpiredError) as 401', () => {
    const resInvalid = createMockRes();
    errorHandler({ name: 'JsonWebTokenError' }, {}, resInvalid, vi.fn());
    expect(resInvalid.statusCode).toBe(401);
    expect(resInvalid.body).toEqual({ success: false, message: 'Invalid token' });

    const resExpired = createMockRes();
    errorHandler({ name: 'TokenExpiredError' }, {}, resExpired, vi.fn());
    expect(resExpired.statusCode).toBe(401);
    expect(resExpired.body).toEqual({ success: false, message: 'Token has expired' });
  });
});
