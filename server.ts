/**
 * Production Entry Point for Node.js Express Server
 */
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServerApp } from './src/backend/serverApp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = createServerApp();
const PORT = process.env.PORT || 3000;

// Serve Vite static assets in production
app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`GridMind AI Server running on port ${PORT}`);
});
