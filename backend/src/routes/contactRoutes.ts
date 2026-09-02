import { Router } from 'express';
import { handleContact } from '../controllers/contactController';
import { generalRateLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/contact', generalRateLimiter, handleContact);

export default router;
