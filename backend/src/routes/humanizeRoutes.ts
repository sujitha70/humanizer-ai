import { Router } from 'express';
import { handleHumanize } from '../controllers/humanizeController';
import { optionalAuth } from '../middleware/authMiddleware';
import { humanizeRateLimiter } from '../middleware/rateLimiter';

const router = Router();

// Guest users can humanize text freely; logged-in users get their generation automatically saved
router.post('/humanize', humanizeRateLimiter, optionalAuth, handleHumanize);

export default router;
