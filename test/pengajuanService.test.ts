import { DuplikatError, ValidasiError } from '../src/domain/errors';
import { InMemoryPengajuanRepository } from '../src/repositories/pengajuanRepository';
import { PengajuanService } from '../src/services/pengajuanService';
import { ValidasiService } from '../src/services/validasiService';
import { inputValid } from './helpers';

describe('PengajuanService (FR-06, FR-07)', () => {
  const waktuTetap = new Date('2026-11-20T08:00:00.000Z');
  let repo: InMemoryPengajuanRepository;
  let svc: PengajuanService;

  beforeEach(() => {
    repo = new InMemoryPengajuanRepository();
    svc = new PengajuanService(repo, new ValidasiService(), () => waktuTetap);
  });

  it('menyimpan pengajuan lengkap dengan ID unik berformat PGJ-<tahun>-<urut> dan status DIAJUKAN', async () => {
    const hasil = await svc.ajukan(inputValid());
    expect(hasil.idPengajuan).toBe('PGJ-2026-0001');
    expect(hasil.status).toBe('DIAJUKAN');
    expect(hasil.tanggalAjuan).toBe('2026-11-20T08:00:00.000Z');
    expect(await repo.cariById('PGJ-2026-0001')).toEqual(hasil);
  });

  it('menaikkan nomor urut untuk pengajuan berikutnya', async () => {
    await svc.ajukan(inputValid());
    const kedua = await svc.ajukan(inputValid({ nim: '254107060101' }));
    expect(kedua.idPengajuan).toBe('PGJ-2026-0002');
  });

  it('melempar ValidasiError dan tidak menyimpan jika data tidak lengkap', async () => {
    await expect(svc.ajukan(inputValid({ nim: 'abc' }))).rejects.toBeInstanceOf(ValidasiError);
    expect(await repo.hitungPadaTahun(2026)).toBe(0);
  });

  it('menolak pengajuan ganda untuk mahasiswa dan beasiswa yang sama', async () => {
    await svc.ajukan(inputValid());
    await expect(svc.ajukan(inputValid())).rejects.toBeInstanceOf(DuplikatError);
  });

  it('mengizinkan mahasiswa yang sama mengajukan beasiswa berbeda', async () => {
    await svc.ajukan(inputValid());
    const lain = await svc.ajukan(inputValid({ idBeasiswa: 'BSW-LAIN-2026' }));
    expect(lain.idPengajuan).toBe('PGJ-2026-0002');
  });

  it('merapikan nama dan email (trim, huruf kecil) sebelum disimpan', async () => {
    const hasil = await svc.ajukan(inputValid({ nama: '  Syafiq  ', email: 'Syafiq@Example.COM' }));
    expect(hasil.nama).toBe('Syafiq');
    expect(hasil.email).toBe('syafiq@example.com');
  });

  it('mengembalikan undefined bila ID tidak ditemukan', async () => {
    expect(await svc.cari('PGJ-2026-9999')).toBeUndefined();
  });
});
