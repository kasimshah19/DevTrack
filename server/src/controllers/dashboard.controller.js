import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import * as dashboardService from '../services/dashboard.service.js';

export const getStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getDashboardStats(req.user.id, req.query);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Dashboard statistics loaded',
    data: stats,
  });
});
