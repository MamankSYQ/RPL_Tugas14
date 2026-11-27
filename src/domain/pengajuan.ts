export const BERKAS_WAJIB = ['KTM', 'TRANSKRIP', 'SURAT_PERMOHONAN'] as const;
export type JenisBerkas = (typeof BERKAS_WAJIB)[number];

export const EKSTENSI_DIIZINKAN = ['.pdf', '.jpg', '.jpeg'] as const;
export const UKURAN_MAKS_KB = 2048;

export interface Berkas {
  jenis: JenisBerkas;
  namaFile: string;
  ukuranKB: number;
}

export interface PengajuanInput {
  nim: string;
  nama: string;
  email: string;
  idBeasiswa: string;
  berkas: Berkas[];
}

export type StatusPengajuan =
  | 'DIAJUKAN'
  | 'BERKAS_LENGKAP'
  | 'BERKAS_TIDAK_LENGKAP'
  | 'TERVERIFIKASI'
  | 'DITOLAK';

export interface Pengajuan extends PengajuanInput {
  idPengajuan: string;
  tanggalAjuan: string; // ISO 8601
  status: StatusPengajuan;
}

export interface FieldError {
  field: string;
  message: string;
}
