import mongoose from 'mongoose';

const CompraSchema = new mongoose.Schema({
    factoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Factory', required: true },
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    descripcion: { type: String, required: true }, // Ej: "Cajón de Frutillas 5kg"
    categoria: { 
        type: String, 
        enum: ['Frutas', 'Pollo', 'Carne', 'Veggie', 'Insumos', 'Otros'], 
        required: true 
    },
    cantidad: { type: Number, default: 1 },
    unidadMedida: { type: String, default: 'kg' },
    montoTotal: { type: Number, required: true },
    proveedor: { type: String, default: 'Varios' },
    metodoPago: { type: String, default: 'Efectivo' },
    fechaCompra: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Compra', CompraSchema);