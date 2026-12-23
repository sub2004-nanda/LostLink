import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    phone: { type: String, trim: true },
  },
  { timestamps: true },
);

// Only for responses to the account owner. Never use this for other users.
userSchema.methods.toAccount = function () {
  return { id: this.id, name: this.name, email: this.email, phone: this.phone };
};

export default mongoose.model('User', userSchema);
