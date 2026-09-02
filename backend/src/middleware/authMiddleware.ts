import { Request, Response, NextFunction } from 'express';
import { supabaseService } from '../services/supabaseService';
import { AuthenticatedUser } from '../types';

// Extend Express Request interface
declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

/**
 * Extracts and verifies Supabase auth token
 */
export async function authenticateToken(req: Request): Promise<AuthenticatedUser | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return null;
  }

  // Check demo guest token
  if (token.startsWith('demo_user_')) {
    return {
      id: token,
      email: 'demo@humanlyai.app',
      role: 'authenticated'
    };
  }

  const client = supabaseService.getClient();
  if (client) {
    try {
      const { data: { user }, error } = await client.auth.getUser(token);
      if (error || !user) {
        return null;
      }
      return {
        id: user.id,
        email: user.email || '',
        role: user.role
      };
    } catch (err) {
      return null;
    }
  }

  return null;
}

/**
 * Middleware: Strictly requires authenticated user
 */
export async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const user = await authenticateToken(req);
  if (!user) {
    res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in to access this feature.'
    });
    return;
  }
  req.user = user;
  next();
}

/**
 * Middleware: Optional authentication (guest access allowed)
 */
export async function optionalAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const user = await authenticateToken(req);
  if (user) {
    req.user = user;
  }
  next();
}
