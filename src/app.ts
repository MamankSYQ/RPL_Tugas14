import express, { NextFunction, Request, Response } from 'express';
import { createPengajuanRouter } from './controllers/pengajuanController';
import { InMemoryPengajuanRepository } from './repositories/pengajuanRepository';
import { PengajuanService } from './services/pengajuanService';

export function createApp(
  service: PengajuanService = new PengajuanService(new InMemoryPengajuanRepository())
): express.Express {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'beasiswa-api' });
  });

  app.use('/api/pengajuan', createPengajuanRouter(service));

  // Penanganan JSON rusak dari express.json()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: Error & { type?: string }, _req: Request, res: Response, _next: NextFunction) => {
    if (err.type === 'entity.parse.failed') {
      res.status(400).json({ message: 'Format JSON tidak valid' });
      return;
    }
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  });

  return app;
}
