import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  // REFERENCIA A LA EMPRESA
  factoryId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Factory', 
    required: true 
  },
  role: { 
    type: String, 
    enum: ['admin', 'socio', 'usuario'], // 'admin' suele ser el dueño de la empresa
    default: 'usuario' 
  },
  resetToken: String,
  expireToken: Date
}, { timestamps: true });

// Hash de password (tu lógica existente se mantiene perfecta)
userSchema.pre('save', async function() { 
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);