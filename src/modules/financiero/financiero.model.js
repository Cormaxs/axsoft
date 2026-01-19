import mongoose from 'mongoose';

const financieroSchema = new mongoose.Schema({
  factoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Factory', required: true },
  entidad: { type: String, default: 'Maraton' },
  porcentajeComision: { type: Number, default: 6 }, // El 6% que anotaste
  ventasTotalesPeriodo: { type: Number, default: 0 },
  comisionCalculada: { type: Number, default: 0 },
  saldoPendienteMétrica: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Financiero', financieroSchema);