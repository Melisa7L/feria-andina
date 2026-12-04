import type { Request, Response, NextFunction } from 'express';

export function validarConsultaSalud(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const formato = req.query.formato;

  if (formato !== undefined && formato !== 'json') {
    res.status(400).json({ error: 'El parámetro formato solo admite "json"' });
    return;
  }

  next();
}