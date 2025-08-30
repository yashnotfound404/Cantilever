import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { register, login, logout, profile, updateProfile } from '../controllers/authController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', authRequired, profile);
router.put('/me', authRequired, updateProfile);

export default router;
