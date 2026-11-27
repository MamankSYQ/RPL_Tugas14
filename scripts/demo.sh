#!/usr/bin/env bash
# Demo singkat fitur Ajukan Beasiswa. Jalankan server dulu: npm run dev
BASE=${BASE:-http://localhost:3000}
H='Content-Type: application/json'
LENGKAP='{"nim":"254107060100","nama":"Abdurrahman Syafiq","email":"syafiq@example.com","idBeasiswa":"BSW-PPA-2026","berkas":[{"jenis":"KTM","namaFile":"ktm.jpg","ukuranKB":300},{"jenis":"TRANSKRIP","namaFile":"transkrip.pdf","ukuranKB":900},{"jenis":"SURAT_PERMOHONAN","namaFile":"surat.pdf","ukuranKB":150}]}'
TIDAK_LENGKAP='{"nim":"123","nama":"Budi","email":"budi@example.com","idBeasiswa":"BSW-PPA-2026","berkas":[{"jenis":"KTM","namaFile":"ktm.docx","ukuranKB":5000}]}'

echo "== 1. Pengajuan tidak lengkap -> 422 + daftar kesalahan (FR-03, FR-04)"
curl -s -w '\nHTTP %{http_code}\n' -X POST "$BASE/api/pengajuan" -H "$H" -d "$TIDAK_LENGKAP"
echo; echo "== 2. Pengajuan lengkap -> 201 + ID Pengajuan (FR-06, FR-07)"
curl -s -w '\nHTTP %{http_code}\n' -X POST "$BASE/api/pengajuan" -H "$H" -d "$LENGKAP"
echo; echo "== 3. Ajukan lagi (duplikat) -> 409"
curl -s -w '\nHTTP %{http_code}\n' -X POST "$BASE/api/pengajuan" -H "$H" -d "$LENGKAP"
echo; echo "== 4. Lihat detail pengajuan"
curl -s -w '\nHTTP %{http_code}\n' "$BASE/api/pengajuan/PGJ-$(date +%Y)-0001"
