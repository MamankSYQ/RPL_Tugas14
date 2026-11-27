import { Pengajuan } from '../domain/pengajuan';

/** Antarmuka IPengajuanRepo (K11). Implementasi basis data dapat menggantikan versi in-memory. */
export interface IPengajuanRepo {
  simpan(pengajuan: Pengajuan): Promise<void>;
  cariById(id: string): Promise<Pengajuan | undefined>;
  cariByNimDanBeasiswa(nim: string, idBeasiswa: string): Promise<Pengajuan | undefined>;
  hitungPadaTahun(tahun: number): Promise<number>;
}

export class InMemoryPengajuanRepository implements IPengajuanRepo {
  private readonly data = new Map<string, Pengajuan>();

  async simpan(pengajuan: Pengajuan): Promise<void> {
    this.data.set(pengajuan.idPengajuan, pengajuan);
  }

  async cariById(id: string): Promise<Pengajuan | undefined> {
    return this.data.get(id);
  }

  async cariByNimDanBeasiswa(nim: string, idBeasiswa: string): Promise<Pengajuan | undefined> {
    return [...this.data.values()].find((p) => p.nim === nim && p.idBeasiswa === idBeasiswa);
  }

  async hitungPadaTahun(tahun: number): Promise<number> {
    return [...this.data.values()].filter((p) => new Date(p.tanggalAjuan).getUTCFullYear() === tahun).length;
  }
}
