import request from 'supertest';
import { createApp } from '../src/app';
import { inputValid } from './helpers';

describe('API /api/pengajuan', () => {
  it('POST 201: pengajuan lengkap menghasilkan ID Pengajuan dan status DIAJUKAN', async () => {
    const res = await request(createApp()).post('/api/pengajuan').send(inputValid());
    expect(res.status).toBe(201);
    expect(res.body.idPengajuan).toMatch(/^PGJ-\d{4}-0001$/);
    expect(res.body.status).toBe('DIAJUKAN');
  });

  it('POST 422: data/berkas tidak lengkap menampilkan daftar kesalahan per field', async () => {
    const res = await request(createApp())
      .post('/api/pengajuan')
      .send(inputValid({ nim: '1', berkas: [] }));
    expect(res.status).toBe(422);
    expect(res.body.message).toBe('Validasi gagal');
    const fields = res.body.errors.map((e: { field: string }) => e.field);
    expect(fields).toEqual(expect.arrayContaining(['nim', 'berkas']));
  });

  it('POST 409: pengajuan ganda untuk beasiswa yang sama ditolak', async () => {
    const app = createApp();
    await request(app).post('/api/pengajuan').send(inputValid());
    const res = await request(app).post('/api/pengajuan').send(inputValid());
    expect(res.status).toBe(409);
  });

  it('POST 400: JSON rusak', async () => {
    const res = await request(createApp())
      .post('/api/pengajuan')
      .set('Content-Type', 'application/json')
      .send('{"nim": ');
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Format JSON tidak valid');
  });

  it('GET 200 dan 404: lihat detail pengajuan berdasarkan ID', async () => {
    const app = createApp();
    const dibuat = await request(app).post('/api/pengajuan').send(inputValid());
    const ada = await request(app).get(`/api/pengajuan/${dibuat.body.idPengajuan}`);
    expect(ada.status).toBe(200);
    expect(ada.body.nim).toBe('254107060100');

    const tidakAda = await request(app).get('/api/pengajuan/PGJ-2026-9999');
    expect(tidakAda.status).toBe(404);
  });
});
