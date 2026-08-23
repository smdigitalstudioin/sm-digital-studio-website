import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { apiRouter } from './server/routes/api';
import { dbManager } from './server/database';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing with large payload support for images / backups
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // Ensure uploads directory exists
  const uploadsDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Dynamic uploads route with automatic disk restoration & fallback
  app.get('/uploads/:filename', (req: Request, res: Response, next) => {
    const filename = req.params.filename;
    const filePath = path.join(uploadsDir, filename);

    // If file exists on disk, serve directly
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }

    // Attempt restoration from persistent media store
    const base64 = dbManager.getMediaStoreItem(filename);
    if (base64) {
      try {
        const matches = base64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
        let mimeType = 'image/png';
        let buffer: Buffer;
        if (matches && matches.length === 3) {
          mimeType = matches[1];
          buffer = Buffer.from(matches[2], 'base64');
        } else {
          buffer = Buffer.from(base64, 'base64');
        }
        // Write back to disk for subsequent requests
        fs.writeFileSync(filePath, buffer);
        res.setHeader('Content-Type', mimeType);
        return res.send(buffer);
      } catch (err) {
        console.warn('[SM STUDIO] Failed to stream restored media:', err);
      }
    }

    // If missing, redirect to high-resolution default poster fallback instead of broken 404
    return res.redirect('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80');
  });

  // Static uploads directory serving
  app.use('/uploads', express.static(uploadsDir));

  // Mount API routes
  app.use('/api', apiRouter);

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SM DIGITAL STUDIO] Production CMS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[SM DIGITAL STUDIO] Fatal server start failure:', err);
  process.exit(1);
});
