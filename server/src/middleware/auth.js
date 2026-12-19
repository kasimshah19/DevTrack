import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new AppError('Authentication required', 401);
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw new AppError('Invalid authorization header format', 401);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new AppError('Session expired, please log in again', 401);
    }
    throw new AppError('Invalid token', 401);
  }

  const user = await User.findById(decoded.sub);
  if (!user) {
    throw new AppError('User no longer exists', 401);
  }

  req.user = user.toJSON();
  next();
});
