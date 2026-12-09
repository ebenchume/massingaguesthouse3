/**
 * @fileoverview Express server for Massinga Guest House.
 * Serves the Vite SPA in development (middleware mode) and dist/ in production,
 * and exposes a real-time visitor & active online session counter at /api/visits.
 */

import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const ONLINE_WINDOW_MS = 60_000;
const DATA_FILE = path.resolve(__dirname, 'contador-dados.json');

interface VisitState {
  total: number;
  online: Record<string, number>;
}

/** Load persisted visitor count safely from disk */
function loadVisitState(): VisitState {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<VisitState>;
      if (
        typeof parsed.total === 'number' &&
        parsed.online &&
        typeof parsed.online === 'object'
      ) {
        return {
          total: Math.max(0, Math.floor(parsed.total)),
          online: { ...parsed.online },
        };
      }
    }
  } catch {
    // Fallback to clean state if file is unreadable
  }
  return { total: 0, online: {} };
}

function saveVisitState(state: VisitState): void {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(state), 'utf-8');
  } catch {
    // Ignore disk write errors in read-only environments
  }
}

const visitState = loadVisitState();

async function startServer() {
  const app = express();

  /**
   * Real-time visitor and online user counter endpoint.
   * Mirrors contador.php semantics: 60s sliding online window per visitor sid.
   */
  app.get('/api/visits', (req, res) => {
    const rawSid = typeof req.query.sid === 'string' ? req.query.sid : '';
    const sid = rawSid.replace(/[^a-zA-Z0-9_-]/g, '');
    const isNewVisit = req.query.novo === '1';

    if (!sid || sid.length > 40) {
      res.status(400).json({ error: 'Identificador de sessão inválido' });
      return;
    }

    const now = Date.now();

    // Evict expired online sessions older than 60 seconds
    for (const [sessionId, lastSeen] of Object.entries(visitState.online)) {
      if (now - lastSeen > ONLINE_WINDOW_MS) {
        delete visitState.online[sessionId];
      }
    }

    visitState.online[sid] = now;
    if (isNewVisit) {
      visitState.total += 1;
    }

    saveVisitState(visitState);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      total: visitState.total,
      online: Object.keys(visitState.online).length,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Massinga Guest House server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
