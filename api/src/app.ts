import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health.routes.js';
import { productosRouter } from './routes/productos.routes.js';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/productos', productosRouter);