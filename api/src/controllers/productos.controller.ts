import type { Request, Response } from 'express';
import { pool } from '../config/db.js';
import type { CrearProductoDTO, Producto } from '../types/producto.types.js';

interface ProductoRow {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  feriante: string;
  precio: string;
  stock: number;
}

export async function listarProductos(_req: Request, res: Response): Promise<void> {
  try {
    const result = await pool.query<ProductoRow>(
      'SELECT id, nombre, descripcion, categoria, feriante, precio, stock FROM productos ORDER BY id ASC'
    );

    const productos: Producto[] = result.rows.map((fila) => ({
      ...fila,
      precio: Number(fila.precio),
    }));

    res.status(200).json(productos);
  } catch {
    res.status(500).json({ error: 'Error al obtener los productos de la feria' });
  }
}

export async function crearProducto(req: Request, res: Response): Promise<void> {
  const { nombre, descripcion = '', categoria, feriante, precio, stock } =
    req.body as CrearProductoDTO;

  try {
    const result = await pool.query<ProductoRow>(
      `INSERT INTO productos (nombre, descripcion, categoria, feriante, precio, stock)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, nombre, descripcion, categoria, feriante, precio, stock`,
      [nombre.trim(), descripcion.trim(), categoria.trim(), feriante.trim(), precio, stock]
    );

    const fila = result.rows[0];
    const productoCreado: Producto = {
      ...fila,
      precio: Number(fila.precio),
    };

    res.status(201).json(productoCreado);
  } catch {
    res.status(500).json({ error: 'Error al registrar el producto' });
  }
}