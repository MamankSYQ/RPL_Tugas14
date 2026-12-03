# Naskah Demo (5 menit)

| Waktu | Aksi | Yang ditunjukkan |
|---|---|---|
| 0:00-0:30 | Buka PR dan README | Fitur: Ajukan Beasiswa (FR-01..04, 06, 07), branch `feature/ajukan-beasiswa` |
| 0:30-1:15 | Tunjukkan struktur `src/` | Controller → Service → Repository (sesuai desain layered/komponen K04, K06, K07, K11) |
| 1:15-2:00 | Buka `validasiService.ts` dan `validasiService.test.ts` | Aturan validasi dan kasus uji |
| 2:00-3:00 | `npm run lint && npm test && npm run build` | Semua hijau, 21 test, coverage ±93% |
| 3:00-3:45 | Tab Actions di GitHub (CI) | Pipeline lint → test → build |
| 3:45-4:45 | `npm run dev`, lalu `./scripts/demo.sh` | 422 (tidak lengkap) → 201 (ID PGJ-…) → 409 (duplikat) → GET detail |
| 4:45-5:00 | Buka `docs/openapi.yaml` di editor.swagger.io | Dokumentasi API; penutup + batasan (in-memory) |
