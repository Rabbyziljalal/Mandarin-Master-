import express, { Application, Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/auth';
import lessonRoutes from './routes/lessons';
import aiRoutes from './routes/ai';
import progressRoutes from './routes/progress';
import videoRoutes from './routes/video';
import importRoutes from './routes/import';
// New advanced features routes
import srsRoutes from './routes/srs';
import gamificationRoutes from './routes/gamification';
import quizzesRoutes from './routes/quizzes';
import adaptiveRoutes from './routes/adaptive';
import speechRoutes from './routes/speech';
import writingRoutes from './routes/writing';
import analyticsRoutes from './routes/analytics';

const app: Application = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mandarin_master';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3100';

// Rate limiting - more lenient for development
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000'), // 1 minute
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '1000'), // 1000 requests per minute
  message: { error: 'Too many requests, please try again later.' }
});

// Middleware
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

const allowedOrigins = process.env.NODE_ENV === 'production'
  ? [FRONTEND_URL].filter(Boolean)
  : true;

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/api/', limiter);

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/video', videoRoutes);
app.use('/api/import', importRoutes);

// Advanced features routes
app.use('/api/srs', srsRoutes); // Spaced Repetition System
app.use('/api/gamification', gamificationRoutes); // XP, Streaks, Badges, Levels
app.use('/api/quizzes', quizzesRoutes); // Enhanced Quiz Engine
app.use('/api/adaptive', adaptiveRoutes); // Adaptive Learning & Recommendations
app.use('/api/speech', speechRoutes); // Speech Recognition & Pronunciation
app.use('/api/writing', writingRoutes); // Writing Practice & Stroke Order
app.use('/api/analytics', analyticsRoutes); // Analytics Dashboard

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Database connection
const mongoUriPreview = MONGO_URI.replace(/:([^@]+)@/, ':****@');
console.log('🔗 Connecting to MongoDB:', mongoUriPreview);
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📚 Frontend URL: ${FRONTEND_URL}`);
      console.log(`🔗 API: http://localhost:${PORT}/api`);
      console.log(`❤️  Health check: http://localhost:${PORT}/health`);
      
      if (!process.env.DEEPSEEK_API_KEY) {
        console.warn('⚠️  DEEPSEEK_API_KEY not set - AI features will use mock responses');
      }
      
      if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'default_secret_change_this') {
        console.warn('⚠️  Using default JWT_SECRET - change this in production!');
      }
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing server...');
  mongoose.connection.close();
  process.exit(0);
});

export default app;
