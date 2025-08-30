import { Router } from 'express';
import { getNews } from '../controllers/news.controller.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

// Public news feed
router.get('/news', getNews);

// Example protected personalized route (optional placeholder)
router.get('/news/personalized', authRequired, getNews);

export default router;
