import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import {
  createActivity,
  getActivities,
  getActivity,
  updateActivity,
  deleteActivity,
  joinActivity,
} from '../controllers/activityController.js';

const router = Router();

router.get('/', getActivities);
router.get('/:id', getActivity);
router.post('/', authRequired, createActivity);
router.put('/:id', authRequired, updateActivity);
router.delete('/:id', authRequired, deleteActivity);
router.post('/:id/join', authRequired, joinActivity);

export default router;
