import type { Request, Response, NextFunction } from 'express';

export function validarCrearProducto(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const body = req.body as Record<string, unknown>;

  if (typeof body.nombre !== 'string' || body.nombre.trim().length < 2) {
    res.status(400).json({ error: 'El nombre del producto es obligatorio (mínimo 2 caracteres)' });
    return;
  }

  if (typeof body.categoria !== 'string' || body.categoria.trim().length === 0) {
    res.status(400).json({ error: 'La categoría es obligatoria' });
    return;
  }

  if (typeof body.feriante !== 'string' || body.feriante.trim().length === 0) {
    res.status(400).json({ error: 'El nombre del feriante es obligatorio' });
    return;
  }

  if (typeof body.precio !== 'number' || Number.isNaN(body.precio) || body.precio <= 0) {
    res.status(400).json({ error: 'El precio debe ser un número mayor a 0' });
    return;
  }

  if (
    typeof body.stock !== 'number' ||
    !Number.isInteger(body.stock) ||
    body.stock < 0
  ) {
    res.status(400).json({ error: 'El stock debe ser un número entero mayor o igual a 0' });
    return;
  }

  next();
}