import express from 'express';
import { registerCompra, getCompras } from './compras.controller.js';
import { protect } from '../auth/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getCompras);
router.post('/', registerCompra);

export default router;