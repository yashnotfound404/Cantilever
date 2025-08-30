import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { getComments, addComment } from '../controllers/commentController.js';

const router = Router();

router.get('/:activityId', getComments);
router.post('/:activityId', authRequired, addComment);

export default router;
