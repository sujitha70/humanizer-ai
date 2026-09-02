import { Router } from 'express';
import {
  getUserHistory,
  getHistoryById,
  deleteHistoryItem,
  clearAllHistory
} from '../controllers/historyController';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

// All history routes require authenticated session
router.get('/history', requireAuth, getUserHistory);
router.get('/history/:id', requireAuth, getHistoryById);
router.delete('/history/:id', requireAuth, deleteHistoryItem);
router.post('/history/:id/delete', requireAuth, deleteHistoryItem);
router.delete('/history', requireAuth, clearAllHistory);

export default router;
