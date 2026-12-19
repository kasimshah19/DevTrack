import { env } from '../config/env.js';
import { getDbStatus } from '../config/db.js';
import { sendSuccess } from '../utils/apiResponse.js';

export function getHealth(_req, res) {
  const database = getDbStatus();
  const isConnected = database === 'connected';

  return sendSuccess(res, {
    statusCode: isConnected ? 200 : 503,
    message: 'DevTrack API is running',
    data: {
      status: isConnected ? 'ok' : 'degraded',
      environment: env.NODE_ENV,
      uptimeSeconds: Math.floor(process.uptime()),
      database,
      timestamp: new Date().toISOString(),
    },
  });
}
