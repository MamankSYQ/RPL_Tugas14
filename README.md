# Beasiswa API

Modul **Pengajuan Beasiswa** (Tugas Praktikum RPL) - REST API Node.js + TypeScript.
Fitur yang diimplementasikan: **Ajukan Beasiswa** (SRS FR-01, FR-02, FR-03, FR-04, FR-06, FR-07).

## Menjalankan
```bash
npm ci
npm run dev                      # http://localhost:3000
npm run lint && npm test && npm run build
./scripts/demo.sh                # demo curl (server harus berjalan)
```

## Arsitektur (mengikuti desain layered tugas sebelumnya)
| Layer | Komponen | Berkas |
|---|---|---|
| Controller (K04) | PengajuanController | `src/controllers/pengajuanController.ts` |
| Service (K06) | ValidasiService | `src/services/validasiService.ts` |
| Service (K07) | PengajuanService | `src/services/pengajuanService.ts` |
| Data Access (K11) | IPengajuanRepo + in-memory | `src/repositories/pengajuanRepository.ts` |

Repository berupa antarmuka (`IPengajuanRepo`) sehingga implementasi basis data (MySQL) dapat menggantikan versi in-memory tanpa mengubah service.

## Traceability FR → Kode → Tes
| FR | Implementasi | Tes |
|---|---|---|
| FR-01, FR-02 | Struktur `PengajuanInput` + berkas (`domain/pengajuan.ts`) | `pengajuan.api.test.ts` |
| FR-03 | `ValidasiService.validasi` | `validasiService.test.ts` |
| FR-04 | Daftar `errors[]` per field (422) | `validasiService.test.ts`, `pengajuan.api.test.ts` |
| FR-06 | `PengajuanService.ajukan` -> `repo.simpan` | `pengajuanService.test.ts` |
| FR-07 | ID `PGJ-<tahun>-<urut>` | `pengajuanService.test.ts` |

## Aturan validasi
- `nim`: 12 digit angka; `nama` wajib; `email` valid; `idBeasiswa` wajib.
- Berkas wajib: `KTM`, `TRANSKRIP`, `SURAT_PERMOHONAN`; format `.pdf/.jpg/.jpeg`; ukuran > 0 dan maks. 2048 KB.
- Satu mahasiswa hanya boleh satu pengajuan per beasiswa (409 bila ganda).

## API
Dokumentasi lengkap OpenAPI: [`docs/openapi.yaml`](docs/openapi.yaml) (buka di https://editor.swagger.io).

| Method | Path | Keterangan | Respons |
|---|---|---|---|
| POST | `/api/pengajuan` | Ajukan beasiswa | 201, 400, 409, 422 |
| GET | `/api/pengajuan/{id}` | Detail pengajuan | 200, 404 |
| GET | `/health` | Cek layanan | 200 |

Contoh:
```bash
curl -X POST localhost:3000/api/pengajuan -H 'Content-Type: application/json' -d '{
  "nim":"254107060100","nama":"Abdurrahman Syafiq","email":"syafiq@example.com",
  "idBeasiswa":"BSW-PPA-2026",
  "berkas":[{"jenis":"KTM","namaFile":"ktm.jpg","ukuranKB":300},
            {"jenis":"TRANSKRIP","namaFile":"transkrip.pdf","ukuranKB":900},
            {"jenis":"SURAT_PERMOHONAN","namaFile":"surat.pdf","ukuranKB":150}]}'
# 201 {"idPengajuan":"PGJ-2026-0001","status":"DIAJUKAN","tanggalAjuan":"..."}
```

## CI
GitHub Actions (`.github/workflows/ci.yml`) pada push `main`/`feature/**` dan pull request: **lint -> test (coverage) -> build** pada Node 20 dan 22.

## Batasan
Penyimpanan masih in-memory (data hilang saat restart); unggah file fisik, notifikasi (FR-08), dan modul verifikasi admin belum termasuk.
