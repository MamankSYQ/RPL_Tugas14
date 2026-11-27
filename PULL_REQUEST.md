# feat: Ajukan Beasiswa (FR-01, FR-02, FR-03, FR-04, FR-06, FR-07)

**Branch:** `feature/ajukan-beasiswa` → `main`

## Ringkasan
Mengimplementasikan fitur **Ajukan Beasiswa** dari SRS Pengajuan Beasiswa: mahasiswa mengirim data dan metadata berkas, sistem memvalidasi, menyimpan, lalu mengembalikan ID Pengajuan.

## Perubahan
- `ValidasiService` (K06): validasi NIM, nama, email, ID beasiswa, kelengkapan, format, dan ukuran berkas; semua kesalahan dikumpulkan per field (FR-03, FR-04).
- `PengajuanService` (K07) + `IPengajuanRepo` in-memory (K11): simpan pengajuan, ID `PGJ-<tahun>-<urut>`, tolak pengajuan ganda (FR-06, FR-07).
- `PengajuanController` (K04): `POST /api/pengajuan`, `GET /api/pengajuan/{id}`.
- Dokumentasi API OpenAPI (`docs/openapi.yaml`) dan README.
- Skrip demo `scripts/demo.sh`.

## Pengujian
- 21 unit/integration test (syarat ≥3 kasus): 8 validasi, 7 service, 5 API, 1 health.
- Coverage ±93% statements (threshold CI 80%).
- CI: lint → test → build (Node 20 & 22).

## Cara uji manual
```bash
npm ci && npm run dev
./scripts/demo.sh
```

## Checklist
- [x] Fitur sesuai SRS (FR terkait tercantum)
- [x] Unit test ≥ 3 kasus
- [x] Pipeline CI (lint + test + build) hijau secara lokal
- [x] Dokumentasi API diperbarui
- [ ] Review dosen/rekan

## Di luar cakupan
Unggah file fisik, notifikasi (FR-08), verifikasi admin, basis data persisten.
