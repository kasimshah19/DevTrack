import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import * as authService from '../services/auth.service.js';

export const register = asyncHandler(async (req, res) => {
  const data = await authService.registerUser(req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Account created successfully',
    data,
  });
});

export const login = asyncHandler(async (req, res) => {
  const data = await authService.loginUser(req.body);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Logged in successfully',
    data,
  });
});

export const me = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.user.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'User profile fetched',
    data: { user },
  });
});
