import mongoose from 'mongoose';
import { CATEGORIES, LOCATIONS, STATUSES, TYPES } from '../config/constants.js';

const schema = new mongoose.Schema(
  {
    type: { type: String, enum: TYPES, required: true, immutable: true },
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    category: { type: String, enum: CATEGORIES, required: true },
    description: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
    location: { type: String, enum: LOCATIONS, required: true },
    locationDetail: { type: String, trim: true, maxlength: 100 },
    date: { type: Date, required: true },
    hiddenDetail: { type: String, trim: true, maxlength: 500, select: false },
    status: { type: String, enum: STATUSES, default: 'open' },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);
schema.index({ type: 1, status: 1, category: 1 });
schema.index({ reportedBy: 1 });
schema.index({ createdAt: -1 });

export default mongoose.model('Item', schema);
