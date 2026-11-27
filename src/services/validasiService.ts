import {
  BERKAS_WAJIB,
  EKSTENSI_DIIZINKAN,
  FieldError,
  UKURAN_MAKS_KB
} from '../domain/pengajuan';

export interface HasilValidasi {
  valid: boolean;
  errors: FieldError[];
}

const NIM_REGEX = /^\d{12}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function nonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

/** K06 ValidasiService - FR-03 (validasi) dan FR-04 (pesan kesalahan jelas). */
export class ValidasiService {
  validasi(input: unknown): HasilValidasi {
    const errors: FieldError[] = [];

    if (!isRecord(input)) {
      return { valid: false, errors: [{ field: 'body', message: 'Body harus berupa objek JSON' }] };
    }

    if (typeof input.nim !== 'string' || !NIM_REGEX.test(input.nim)) {
      errors.push({ field: 'nim', message: 'NIM wajib diisi dan terdiri dari 12 digit angka' });
    }
    if (!nonEmptyString(input.nama)) {
      errors.push({ field: 'nama', message: 'Nama wajib diisi' });
    }
    if (typeof input.email !== 'string' || !EMAIL_REGEX.test(input.email)) {
      errors.push({ field: 'email', message: 'Email tidak valid' });
    }
    if (!nonEmptyString(input.idBeasiswa)) {
      errors.push({ field: 'idBeasiswa', message: 'ID beasiswa wajib diisi' });
    }

    this.validasiBerkas(input.berkas, errors);

    return { valid: errors.length === 0, errors };
  }

  private validasiBerkas(berkas: unknown, errors: FieldError[]): void {
    if (!Array.isArray(berkas)) {
      errors.push({ field: 'berkas', message: 'Berkas wajib berupa daftar (array)' });
      return;
    }

    const jenisTerisi = new Set<string>();
    berkas.forEach((b: unknown, i: number) => {
      const prefix = `berkas[${i}]`;
      if (!isRecord(b)) {
        errors.push({ field: prefix, message: 'Data berkas tidak valid' });
        return;
      }
      if (typeof b.jenis !== 'string' || !(BERKAS_WAJIB as readonly string[]).includes(b.jenis)) {
        errors.push({
          field: `${prefix}.jenis`,
          message: `Jenis berkas harus salah satu dari: ${BERKAS_WAJIB.join(', ')}`
        });
      } else {
        jenisTerisi.add(b.jenis);
      }
      if (!nonEmptyString(b.namaFile)) {
        errors.push({ field: `${prefix}.namaFile`, message: 'Nama file wajib diisi' });
      } else {
        const nama = b.namaFile.toLowerCase();
        if (!EKSTENSI_DIIZINKAN.some((ext) => nama.endsWith(ext))) {
          errors.push({
            field: `${prefix}.namaFile`,
            message: `Format file harus ${EKSTENSI_DIIZINKAN.join(', ')}`
          });
        }
      }
      if (typeof b.ukuranKB !== 'number' || !(b.ukuranKB > 0) || b.ukuranKB > UKURAN_MAKS_KB) {
        errors.push({
          field: `${prefix}.ukuranKB`,
          message: `Ukuran berkas harus lebih dari 0 dan maksimal ${UKURAN_MAKS_KB} KB`
        });
      }
    });

    const kurang = BERKAS_WAJIB.filter((j) => !jenisTerisi.has(j));
    if (kurang.length > 0) {
      errors.push({ field: 'berkas', message: `Berkas wajib belum lengkap: ${kurang.join(', ')}` });
    }
  }
}
