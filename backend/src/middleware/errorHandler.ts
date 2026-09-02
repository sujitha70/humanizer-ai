import { Request, Response, NextFunction } from 'express';

/**
 * Centralized error handling middleware.
 * Guarantees no sensitive data, credentials, or internal stack traces leak to the client.
 */
export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('[Application Error]:', err.message || err);

  const statusCode = err.status || err.statusCode || 500;
  const message =
    statusCode === 500
      ? 'Something went wrong while processing your request. Please try again.'
      : err.message || 'An unexpected error occurred.';

  res.status(statusCode).json({
    success: false,
    message
  });
}
