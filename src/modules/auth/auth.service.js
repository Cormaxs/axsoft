import User from './user.model.js';
import Factory from './factory.model.js'; // Ajusta la ruta
import generateToken from "../utils/generate-token.js";

export const register = async (userData) => {
  const { email, password, factoryName, taxId } = userData;

  const userExists = await User.findOne({ email });
  if (userExists) throw new Error('El usuario ya existe');

  // 1. Crear la Empresa (Factory) primero
  const newFactory = await Factory.create({
    name: factoryName,
    taxId: taxId
  });

  // 2. Crear el Usuario vinculado a esa Factory
  // El primer usuario registrado es por defecto 'admin' o 'socio'
  const user = await User.create({ 
    email, 
    password, 
    role: 'admin', 
    factoryId: newFactory._id 
  });

  // 3. Actualizar la Factory con el ID del dueño (opcional, pero recomendado)
  newFactory.owner = user._id;
  await newFactory.save();

  return {
    user: { id: user._id, email: user.email, role: user.role, factoryId: user.factoryId },
    token: generateToken(user._id)
  };
};

export const login = async (email, password) => {
  const user = await User.findOne({ email }).populate('factoryId', 'name isActive');
  
  if (user && (await user.comparePassword(password))) {
    if (!user.factoryId.isActive) throw new Error('La empresa se encuentra suspendida');

    return {
      user: { 
        id: user._id, 
        email: user.email, 
        role: user.role, 
        factoryId: user.factoryId._id,
        factoryName: user.factoryId.name 
      },
      token: generateToken(user._id)
    };
  }
  throw new Error('Credenciales inválidas');
};


export const registerEmployee = async (employeeData) => {
  const { email, password, role, factoryId } = employeeData;

  // 1. Validar que el email no esté en uso
  const userExists = await User.findOne({ email });
  if (userExists) throw new Error('El email ya está registrado');

  // 2. Validar que el rol sea válido para un empleado (no debería poder crearse otro admin total)
  const validRoles = ['socio', 'usuario'];
  const assignedRole = validRoles.includes(role) ? role : 'usuario';

  // 3. Crear el usuario vinculado a la empresa del administrador
  const user = await User.create({
    email,
    password,
    role: assignedRole,
    factoryId: factoryId
  });

  return {
    id: user._id,
    email: user.email,
    role: user.role,
    factoryId: user.factoryId
  };
};



// Actualizar Perfil de Usuario
export const updateUserService = async (userId, updateData) => {
  // Bloqueamos que se cambie el factoryId o el password por esta vía
  const { factoryId, password, ...safeData } = updateData;
  return await User.findByIdAndUpdate(userId, safeData, { new: true }).select('-password');
};

// Actualizar Datos de la Empresa
export const updateFactoryService = async (factoryId, factoryData) => {
  return await Factory.findByIdAndUpdate(factoryId, factoryData, { new: true });
};

export const getEmployeesService = async (factoryId) => {
  // Buscamos usuarios que pertenezcan a la empresa
  // Opcional: .find({ factoryId, role: { $ne: 'admin' } }) si no quieres verte a ti mismo
  return await User.find({ factoryId })
    .select('-password') // Por seguridad, nunca enviamos el hash de la contraseña
    .sort({ createdAt: -1 }); // Los más nuevos primero
};

export const removeEmployeeService = async (employeeId, adminFactoryId) => {
  const user = await User.findOne({ _id: employeeId, factoryId: adminFactoryId });
  if (!user) throw new Error('Empleado no encontrado en esta empresa');
  
  return await User.findByIdAndDelete(employeeId);
};