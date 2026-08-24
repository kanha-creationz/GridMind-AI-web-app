/**
 * GridMind Express Server Application Entry Point
 */
import express, { Express } from 'express';
import dotenv from 'dotenv';
import apiRouter from './routes/api';

dotenv.config();

export function createServerApp(): Express {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Mount API Router under /api
  app.use('/api', apiRouter);

  // Health check endpoint
  app.get('/api/ping', (req, res) => {
    res.json({ status: 'pong', app: 'GridMind AI Server', timestamp: new Date().toISOString() });
  });

  return app;
}
