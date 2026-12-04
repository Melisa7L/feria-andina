import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';

describe('GET /api/health', () => {
  it('responde 200 cuando el servidor está activo', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      estado: 'ok',
      servicio: 'api-feria-andina',
    });
  });

  it('responde 400 si el parámetro formato es inválido', async () => {
    const response = await request(app).get('/api/health?formato=xml');

    expect(response.status).toBe(400);
  });
});