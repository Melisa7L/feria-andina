import { Router } from 'express';
import { validarConsultaSalud } from '../validations/health.validation.js';
import { obtenerEstadoServidor } from '../controllers/health.controller.js';

export const healthRouter = Router();

healthRouter.get('/', validarConsultaSalud, obtenerEstadoServidor);