import * as authService from './auth.service.js';

export const registerUser = async (req, res) => {
  try {
    const result = await authService.register(req.body);
   // console.log("resivido -> ", result.user, result.token);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    console.log("Login request body -> ", req.body);
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  // req.user viene inyectado por el middleware de protección
  res.json(req.user);
};

export const updateUser = async (req, res) => {
  try {
    const updated = await authService.update(req.params.id, req.body);
    res.json({ message: 'Usuario actualizado', updated });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await authService.remove(req.params.id);
    res.json({ message: `Usuario con id ${req.params.id} eliminado` });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const createEmployee = async (req, res) => {
  try {
    // Tomamos el factoryId del administrador logueado (inyectado por el middleware)
    const adminFactoryId = req.factoryId; 
    
    // El admin envía los datos del nuevo empleado en el body
    const employeeData = {
      ...req.body,
      factoryId: adminFactoryId // Forzamos que pertenezca a su misma empresa
    };

    const result = await authService.registerEmployee(employeeData);
    res.status(201).json({
      message: 'Empleado creado exitosamente dentro de su empresa',
      user: result
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar el perfil del usuario logueado
export const updateUserProfile = async (req, res) => {
  try {
    const updated = await authService.updateUserService(req.user._id, req.body);
    res.json({ message: 'Perfil actualizado', user: updated });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar los datos de la empresa (Solo Admin)
export const updateFactoryInfo = async (req, res) => {
  try {
    console.log("datos de la empresa -> ", req.body)
    // Usamos req.factoryId que viene del middleware de protección
    const updatedFactory = await authService.updateFactoryService(req.factoryId, req.body);
    res.json({ message: 'Empresa actualizada', factory: updatedFactory });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getEmployeesByFactory = async (req, res) => {
  try {
    // El factoryId viene del admin logueado gracias al middleware protect
    const factoryId = req.factoryId; 

    const employees = await authService.getEmployeesService(factoryId);
    
    res.json({
      total: employees.length,
      employees
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    // Validamos que el empleado a borrar pertenezca a la empresa del admin
    await authService.removeEmployeeService(id, req.factoryId);
    res.json({ message: 'Empleado eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};