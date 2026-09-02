import rateLimit from 'express-rate-limit';

// Rate limiter for humanize endpoint: 60 requests per 15 minutes per IP
export const humanizeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please wait a few moments before humanizing more text.'
  }
});

// General API rate limiter: 200 requests per 15 minutes per IP
export const generalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Rate limit exceeded. Please try again later.'
  }
});
