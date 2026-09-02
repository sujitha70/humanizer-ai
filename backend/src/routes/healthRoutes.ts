import { Router, Request, Response } from 'express';
import { config } from '../config/env';

const router = Router();

router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'HumanlyAI Backend',
    timestamp: new Date().toISOString(),
    gemini_configured: config.isGeminiConfigured,
    supabase_configured: config.isSupabaseConfigured
  });
});

export default router;
