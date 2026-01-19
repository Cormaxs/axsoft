import express from 'express';
import { registerGasto, getGastos, deleteGasto } from './gastos.controller.js';
import {protect} from '../auth/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.post('/', registerGasto);
router.get('/', getGastos);
router.delete('/:id', deleteGasto);

export default router;