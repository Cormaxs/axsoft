import mongoose from 'mongoose';

const ventaSchema = new mongoose.Schema({
  factoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Factory', required: true },
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Detalles del producto/servicio
  descripcion: { type: String, required: true },
  categoria: { type: String, required: true },
  cantidad: { type: Number, default: 1 },
  unidadMedida: { type: String, default: 'unidades' },

  // Precios y cálculos
  montoBruto: { type: Number, required: true }, // Precio original
  descuento: { type: Number, default: 0 },
  montoNeto: { type: Number, required: true }, // Lo que paga el cliente final
  
  // Gestión de cobro
  metodoPago: { type: String, enum: ['Efectivo', 'Tarjeta', 'Transferencia'], default: 'Efectivo' },
  pagado: { type: Boolean, default: false },
  clienteNombre: { type: String }, // Para las notas de "A crédito"

  // NUEVOS CAMPOS FINANCIEROS
  comisionPorcentaje: { type: Number, default: 0 }, // Ej: 3.5
  comisionMonto: { type: Number, default: 0 },     // Ej: montoNeto * 0.035
  montoRealRecibido: { type: Number, required: true }, // montoNeto - comisionMonto
  
  cuotas: { type: Number, default: 1 },
  
  fecha: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Venta', ventaSchema);