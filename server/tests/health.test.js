import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('Health, Headers, and Routing', () => {
  it('GET /api/health returns 200 with connected database status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('DevTrack API is running');
    expect(res.body.data).toMatchObject({
      status: 'ok',
      environment: 'test',
      database: 'connected',
    });
    expect(typeof res.body.data.uptimeSeconds).toBe('number');
    expect(res.body.data.timestamp).toBeDefined();
  });

  it('returns 404 in standard error format for unknown routes', async () => {
    const res = await request(app).get('/api/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      message: 'Route not found: GET /api/does-not-exist',
    });
  });

  it('returns CORS header allowing CLIENT_URL origin', async () => {
    const res = await request(app)
      .get('/api/health')
      .set('Origin', 'http://localhost:5173');

    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
  });

  it('includes security headers from helmet', async () => {
    const res = await request(app).get('/api/health');

    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-dns-prefetch-control']).toBe('off');
  });
});
