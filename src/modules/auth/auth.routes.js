import express from 'express';
import { protect, authorize } from './auth.middleware.js';
import { 
  registerUser, 
  loginUser, 
  getUserProfile,
  createEmployee,
  updateUserProfile,
  updateFactoryInfo,
  getEmployeesByFactory,
  deleteEmployee
} from './auth.controller.js';

const router = express.Router();

// Registro de nueva Empresa + Dueño
router.post('/register', registerUser);
router.post('/login', loginUser);

// Perfil de usuario logueado
router.get('/profile', protect, getUserProfile);
//ver los empleados de la empresa (Solo admin y socio)
router.get('/employees', protect, authorize('admin', 'socio'), getEmployeesByFactory);
// Crear empleados (Solo el admin de la empresa puede)
// Al crear un empleado, el servicio debe asignarle automáticamente el req.factoryId del admin
router.post('/create-employee', protect, authorize('admin', 'socio'), createEmployee);

//eliminar empleados
router.delete('/employee/:id', protect, authorize('admin'), deleteEmployee);
// --- Rutas de Actualización ---

// Cualquier usuario logueado puede editar su propio perfil
router.post('/update-me', protect, updateUserProfile);

// Solo el Admin o Socio puede editar los datos de la empresa (Nombre, TaxID, etc.)
router.post('/update-factory', protect, authorize('admin', 'socio'), updateFactoryInfo);

export default router;