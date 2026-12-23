import mongoose from 'mongoose';

const ref = (model) => ({ type: mongoose.Schema.Types.ObjectId, ref: model, required: true });
const schema = new mongoose.Schema(
  {
    item: ref('Item'),
    claimant: ref('User'),
    proof: { type: String, required: true, trim: true, minlength: 10, maxlength: 500 },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    decidedAt: Date,
  },
  { timestamps: true },
);
schema.index({ item: 1, claimant: 1 }, { unique: true });

export default mongoose.model('Claim', schema);
