import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import workRoutes from './routes/workRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import homepageRoutes from './routes/homepageRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import publicRoutes from './routes/publicRoutes.js';
import mediaRoutes, {
  ensureStorageDirs,
  getMediaStorageDir,
} from './routes/mediaRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((o) => o.trim()),
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));

// Persistent public media serving with safe headers for SVG and nosniff
app.use(
  '/uploads',
  express.static(getMediaStorageDir(), {
    immutable: false,
    maxAge: '7d',
    setHeaders: (res, filePath) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      if (filePath.toLowerCase().endsWith('.svg')) {
        res.setHeader(
          'Content-Security-Policy',
          "default-src 'none'; style-src 'unsafe-inline'; sandbox"
        );
      }
    },
  })
);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Ensure MongoDB connection is ready for serverless cold starts
app.use('/api', async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin/works', workRoutes);
app.use('/api/admin/blogs', blogRoutes);
app.use('/api/admin/homepage', homepageRoutes);
app.use('/api/admin/settings', settingsRoutes);
app.use('/api/admin/leads', leadRoutes);
app.use('/api/admin/media', mediaRoutes);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

app.use(errorHandler);

if (!process.env.VERCEL) {
  Promise.all([connectDB(), ensureStorageDirs()])
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Backend listening on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start backend:', err.message);
      process.exit(1);
    });
}

export default app;
