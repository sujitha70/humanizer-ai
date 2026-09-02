import { Request, Response, NextFunction } from 'express';
import { supabaseService } from '../services/supabaseService';

export async function getUserHistory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user!.id;
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const limit = typeof req.query.limit === 'string' ? parseInt(req.query.limit, 10) : 50;

    const history = await supabaseService.getHistory(userId, search, limit);

    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    next(error);
  }
}

export async function getHistoryById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const record = await supabaseService.getGenerationById(userId, id);
    if (!record) {
      res.status(404).json({
        success: false,
        message: 'Generation record not found.'
      });
      return;
    }

    res.json({
      success: true,
      data: record
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteHistoryItem(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const deleted = await supabaseService.deleteGeneration(userId, id);
    if (!deleted) {
      res.status(404).json({
        success: false,
        message: 'Could not find the generation to delete.'
      });
      return;
    }

    res.json({
      success: true,
      message: 'History item deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
}

export async function clearAllHistory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user!.id;
    await supabaseService.clearHistory(userId);

    res.json({
      success: true,
      message: 'All history cleared successfully.'
    });
  } catch (error) {
    next(error);
  }
}
