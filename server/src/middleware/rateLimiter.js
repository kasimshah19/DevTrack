import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

// Limit repeated auth attempts to slow down brute-force attacks while bypassing in test runs unless explicitly enabled.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  skip: () => env.NODE_ENV === 'test' && process.env.ENABLE_RATE_LIMIT_TEST !== 'true',
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later',
  },
});
