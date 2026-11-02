import mongoose from 'mongoose';

const drawingSchema = new mongoose.Schema(
  { src: String, label: String },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    location: { type: String, default: '' },
    category: { type: String, enum: ['commercial', 'residential', 'exterior', 'tours'], required: true },
    order: { type: Number, default: 0 },
    description: { type: String, default: '' },
    hero: String,
    renders: [String],
    drawings: [drawingSchema],
    // Paste a Kuula (or any 360) share link here later and a "360 Tour" tab appears automatically
    tour360Url: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
