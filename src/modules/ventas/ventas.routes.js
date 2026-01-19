import express from 'express';
import { protect, authorize } from '../auth/auth.middleware.js';
import { crearVenta, listarVentas } from './ventas.controller.js';

const router = express.Router();

// Todas las rutas de ventas requieren estar logueado
router.use(protect);

// Registrar venta: Cualquier rol puede (Cajero, Admin, Socio)
router.post('/', crearVenta);

// Ver historial: Cualquier rol dentro de la empresa
router.get('/', listarVentas);

export default router;