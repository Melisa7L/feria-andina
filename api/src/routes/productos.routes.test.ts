import { describe, it, expect, vi, afterEach } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { pool } from '../config/db.js';

describe('Rutas /api/productos', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('GET /api/productos devuelve el listado de productos', async () => {
    vi.spyOn(pool, 'query').mockResolvedValueOnce({
      rows: [
        {
          id: 1,
          nombre: 'Quinua Real',
          descripcion: 'Orgánica',
          categoria: 'Granos',
          feriante: 'Cooperativa',
          precio: '4500.00',
          stock: 10,
        },
      ],
    } as never);

    const response = await request(app).get('/api/productos');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([
      {
        id: 1,
        nombre: 'Quinua Real',
        descripcion: 'Orgánica',
        categoria: 'Granos',
        feriante: 'Cooperativa',
        precio: 4500,
        stock: 10,
      },
    ]);
  });

  it('POST /api/productos responde 400 si faltan datos obligatorios o el precio es inválido', async () => {
    const response = await request(app).post('/api/productos').send({
      nombre: 'A',
      categoria: 'Textiles',
      feriante: 'Artesanas',
      precio: -100,
      stock: 5,
    });

    expect(response.status).toBe(400);
  });

  it('POST /api/productos crea un producto válido y responde 201', async () => {
    vi.spyOn(pool, 'query').mockResolvedValueOnce({
      rows: [
        {
          id: 2,
          nombre: 'Aguayo',
          descripcion: 'Tejido a mano',
          categoria: 'Textiles',
          feriante: 'Artesanas de la Puna',
          precio: '18500.00',
          stock: 4,
        },
      ],
    } as never);

    const response = await request(app).post('/api/productos').send({
      nombre: 'Aguayo',
      descripcion: 'Tejido a mano',
      categoria: 'Textiles',
      feriante: 'Artesanas de la Puna',
      precio: 18500,
      stock: 4,
    });

    expect(response.status).toBe(201);
    expect(response.body.id).toBe(2);
    expect(response.body.precio).toBe(18500);
  });
});