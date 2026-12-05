import { Router } from 'express';
import { validarCrearProducto } from '../validations/productos.validation.js';
import { listarProductos, crearProducto } from '../controllers/productos.controller.js';

export const productosRouter = Router();

productosRouter.get('/', listarProductos);
productosRouter.post('/', validarCrearProducto, crearProducto);