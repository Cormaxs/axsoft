import mongoose from 'mongoose';

const GastoSchema = new mongoose.Schema({
    factoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Factory', required: true },
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    descripcion: { type: String, required: true }, // Ej: "Pago Luz Edesur"
    categoria: { 
        type: String, 
        enum: ['Luz', 'Agua', 'Alquiler', 'Internet', 'Impuestos', 'Mantenimiento', 'Otros'], 
        required: true 
    },
    monto: { type: Number, required: true },
    metodoPago: { type: String, default: 'Efectivo' },
    fechaGasto: { type: Date, default: Date.now },
    comprobanteUrl: { type: String }, // Opcional por si subes fotos de facturas
    esRecurrente: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Gasto', GastoSchema);