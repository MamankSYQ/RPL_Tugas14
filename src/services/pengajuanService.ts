import { DuplikatError, ValidasiError } from '../domain/errors';
import { Pengajuan, PengajuanInput } from '../domain/pengajuan';
import { IPengajuanRepo } from '../repositories/pengajuanRepository';
import { ValidasiService } from './validasiService';

/** K07 PengajuanService - FR-06 (simpan pengajuan) dan FR-07 (ID Pengajuan unik). */
export class PengajuanService {
  constructor(
    private readonly repo: IPengajuanRepo,
    private readonly validasi: ValidasiService = new ValidasiService(),
    private readonly now: () => Date = () => new Date()
  ) {}

  async ajukan(input: unknown): Promise<Pengajuan> {
    const hasil = this.validasi.validasi(input);
    if (!hasil.valid) {
      throw new ValidasiError(hasil.errors);
    }

    const data = input as PengajuanInput;
    const nim = data.nim;
    const idBeasiswa = data.idBeasiswa.trim();

    if (await this.repo.cariByNimDanBeasiswa(nim, idBeasiswa)) {
      throw new DuplikatError(nim, idBeasiswa);
    }

    const waktu = this.now();
    const tahun = waktu.getUTCFullYear();
    const urutan = (await this.repo.hitungPadaTahun(tahun)) + 1;

    const pengajuan: Pengajuan = {
      idPengajuan: `PGJ-${tahun}-${String(urutan).padStart(4, '0')}`,
      nim,
      nama: data.nama.trim(),
      email: data.email.trim().toLowerCase(),
      idBeasiswa,
      berkas: data.berkas,
      tanggalAjuan: waktu.toISOString(),
      status: 'DIAJUKAN'
    };

    await this.repo.simpan(pengajuan);
    return pengajuan;
  }

  cari(id: string): Promise<Pengajuan | undefined> {
    return this.repo.cariById(id);
  }
}
