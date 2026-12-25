// Purpose: Builds the Express application with middleware and API routes.
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { getMySummary } from './controllers/authController.js';
import { protect } from './middleware/auth.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.js';
import reportRoutes from './routes/reports.js';

const app = express();

// Security & HTTP middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '10kb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Health check
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'jalsetu-api' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.get('/api/users/me/summary', protect, getMySummary);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
