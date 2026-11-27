import { FieldError } from './pengajuan';

export class ValidasiError extends Error {
  constructor(public readonly errors: FieldError[]) {
    super('Validasi gagal');
    this.name = 'ValidasiError';
  }
}

export class DuplikatError extends Error {
  constructor(nim: string, idBeasiswa: string) {
    super(`Mahasiswa ${nim} sudah mengajukan beasiswa ${idBeasiswa}`);
    this.name = 'DuplikatError';
  }
}
