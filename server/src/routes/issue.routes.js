import { Router } from 'express';
import {
  create,
  list,
  getOne,
  update,
  remove,
  changeStatus,
} from '../controllers/issue.controller.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createIssueSchema,
  updateIssueSchema,
  updateStatusSchema,
  listIssuesQuerySchema,
  idParamSchema,
} from '../validators/issue.validator.js';

const router = Router();

router.use(protect);

router.get('/', validate(listIssuesQuerySchema, 'query'), list);
router.post('/', validate(createIssueSchema), create);
router.get('/:id', validate(idParamSchema, 'params'), getOne);
router.patch('/:id', validate(idParamSchema, 'params'), validate(updateIssueSchema), update);
router.delete('/:id', validate(idParamSchema, 'params'), remove);
router.patch(
  '/:id/status',
  validate(idParamSchema, 'params'),
  validate(updateStatusSchema),
  changeStatus
);

export default router;
