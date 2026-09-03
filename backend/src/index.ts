import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/env';
import humanizeRoutes from './routes/humanizeRoutes';
import historyRoutes from './routes/historyRoutes';
import statsRoutes from './routes/statsRoutes';
import contactRoutes from './routes/contactRoutes';
import healthRoutes from './routes/healthRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// CORS configuration
const allowedOrigins = [
  config.frontendUrl,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000'
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl) or if in allowed list
      if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV === 'development') {
        callback(null, true);
      } else {
        callback(null, true); // Permissive for easy local development
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Body parsing
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Mount API routes (supports both /api/humanize and /humanize)
app.use('/api', humanizeRoutes);
app.use('/', humanizeRoutes);
app.use('/api', historyRoutes);
app.use('/', historyRoutes);
app.use('/api', statsRoutes);
app.use('/', statsRoutes);
app.use('/api', contactRoutes);
app.use('/', contactRoutes);
app.use('/api', healthRoutes);
app.use('/', healthRoutes);

// Root fallback route
app.get('/', (req, res) => {
  res.json({
    name: 'HumanlyAI API',
    tagline: 'Make AI text sound naturally yours.',
    status: 'running',
    docs: '/api/health'
  });
});

// Centralized error handler
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, '0.0.0.0', () => {
  console.log('====================================================');
  console.log(`✨ HumanlyAI Backend Server running on port ${PORT}`);
  console.log(`🌐 API Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🤖 Gemini AI Configured: ${config.isGeminiConfigured ? 'YES ✅' : 'NO (Demo Mode Active) ⚠️'}`);
  console.log(`🗄️  Supabase Configured: ${config.isSupabaseConfigured ? 'YES ✅' : 'NO (Local Fallback Active) ⚠️'}`);
  console.log('====================================================');
});

export default app;
