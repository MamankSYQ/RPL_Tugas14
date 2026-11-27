import { Request, Response, Router } from 'express';
import { DuplikatError, ValidasiError } from '../domain/errors';
import { PengajuanService } from '../services/pengajuanService';

/** K04 PengajuanController - antarmuka IPengajuanAPI. */
export function createPengajuanRouter(service: PengajuanService): Router {
  const router = Router();

  router.post('/', async (req: Request, res: Response) => {
    try {
      const pengajuan = await service.ajukan(req.body);
      res.status(201).json({
        idPengajuan: pengajuan.idPengajuan,
        status: pengajuan.status,
        tanggalAjuan: pengajuan.tanggalAjuan
      });
    } catch (err) {
      if (err instanceof ValidasiError) {
        res.status(422).json({ message: 'Validasi gagal', errors: err.errors });
      } else if (err instanceof DuplikatError) {
        res.status(409).json({ message: err.message });
      } else {
        console.error(err);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
      }
    }
  });

  router.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
    const pengajuan = await service.cari(req.params.id);
    if (!pengajuan) {
      res.status(404).json({ message: `Pengajuan ${req.params.id} tidak ditemukan` });
      return;
    }
    res.json(pengajuan);
  });

  return router;
}
