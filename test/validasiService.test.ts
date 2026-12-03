import { ValidasiService } from '../src/services/validasiService';
import { inputValid } from './helpers';

describe('ValidasiService (FR-03, FR-04)', () => {
  const svc = new ValidasiService();

  it('lolos untuk data dan berkas yang lengkap', () => {
    const hasil = svc.validasi(inputValid());
    expect(hasil.valid).toBe(true);
    expect(hasil.errors).toHaveLength(0);
  });

  it('menolak NIM bukan 12 digit angka', () => {
    const hasil = svc.validasi(inputValid({ nim: '12345' }));
    expect(hasil.valid).toBe(false);
    expect(hasil.errors.map((e) => e.field)).toContain('nim');
  });

  it('menolak email tidak valid', () => {
    const hasil = svc.validasi(inputValid({ email: 'bukan-email' }));
    expect(hasil.errors.map((e) => e.field)).toContain('email');
  });

  it('menyebutkan jenis berkas wajib yang belum diunggah', () => {
    const hasil = svc.validasi(inputValid({ berkas: [{ jenis: 'KTM', namaFile: 'ktm.jpg', ukuranKB: 100 }] }));
    const err = hasil.errors.find((e) => e.field === 'berkas');
    expect(err?.message).toContain('TRANSKRIP');
    expect(err?.message).toContain('SURAT_PERMOHONAN');
    expect(err?.message).not.toContain('KTM');
  });

  it('menolak format file selain PDF/JPG', () => {
    const data = inputValid();
    data.berkas[1] = { jenis: 'TRANSKRIP', namaFile: 'transkrip.docx', ukuranKB: 100 };
    const hasil = svc.validasi(data);
    expect(hasil.errors.map((e) => e.field)).toContain('berkas[1].namaFile');
  });

  it('menolak berkas berukuran lebih dari 2048 KB dan menerima tepat 2048 KB', () => {
    const lebih = inputValid();
    lebih.berkas[0].ukuranKB = 2049;
    expect(svc.validasi(lebih).errors.map((e) => e.field)).toContain('berkas[0].ukuranKB');

    const batas = inputValid();
    batas.berkas[0].ukuranKB = 2048;
    expect(svc.validasi(batas).valid).toBe(true);
  });

  it('menolak body yang bukan objek dan berkas yang bukan array', () => {
    expect(svc.validasi(null).errors[0].field).toBe('body');
    const hasil = svc.validasi({ ...inputValid(), berkas: 'ktm.jpg' });
    expect(hasil.errors.map((e) => e.field)).toContain('berkas');
  });

  it('mengumpulkan semua kesalahan sekaligus (bukan berhenti di yang pertama)', () => {
    const hasil = svc.validasi({ nim: 'x', nama: '', email: 'y', idBeasiswa: '', berkas: [] });
    expect(hasil.errors.length).toBeGreaterThanOrEqual(5);
  });
});
