import { Request, Response, NextFunction } from 'express';
import { supabaseService } from '../services/supabaseService';

export async function getUserStats(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user!.id;
    const stats = await supabaseService.getUserStats(userId);

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
}
