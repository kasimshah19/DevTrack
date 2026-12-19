import { Router } from 'express';
import { getStats } from '../controllers/dashboard.controller.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { dashboardQuerySchema } from '../validators/dashboard.validator.js';

const router = Router();

router.get('/stats', protect, validate(dashboardQuerySchema, 'query'), getStats);

export default router;
