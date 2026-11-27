import { PengajuanInput } from '../src/domain/pengajuan';

export function inputValid(overrides: Partial<PengajuanInput> = {}): PengajuanInput {
  return {
    nim: '254107060100',
    nama: 'Abdurrahman Syafiq',
    email: 'syafiq@example.com',
    idBeasiswa: 'BSW-PPA-2026',
    berkas: [
      { jenis: 'KTM', namaFile: 'ktm.jpg', ukuranKB: 300 },
      { jenis: 'TRANSKRIP', namaFile: 'transkrip.pdf', ukuranKB: 900 },
      { jenis: 'SURAT_PERMOHONAN', namaFile: 'surat.pdf', ukuranKB: 150 }
    ],
    ...overrides
  };
}
