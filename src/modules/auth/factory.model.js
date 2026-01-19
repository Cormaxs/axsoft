import mongoose from 'mongoose';

const factorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  taxId: { type: String, unique: true }, // Ejemplo: NIT o RUT
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  plan: { 
    type: String, 
    enum: ['free', 'basic', 'premium'], 
    default: 'free' 
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Factory', factorySchema);