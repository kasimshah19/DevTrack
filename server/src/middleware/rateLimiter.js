import rateLimit from 'express-rate-limit';

// Limit repeated auth attempts to slow down brute-force attacks once Phase 2 auth routes are added.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later',
  },
});
