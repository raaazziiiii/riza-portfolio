import mongoose from 'mongoose';

const drawingSchema = new mongoose.Schema(
  { src: String, label: String },
  { _id: false }
);

const sceneGallerySchema = new mongoose.Schema(
  { eyebrow: String, title: String, intro: String },
  { _id: false }
);

const renderGroupSchema = new mongoose.Schema(
  { title: String, renders: [String] },
  { _id: false }
);

const designSetSchema = new mongoose.Schema(
  {
    title: String,
    pageNumber: Number,
    renders: [String],
    drawings: [drawingSchema],
    renderGroups: [renderGroupSchema]
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    location: { type: String, required: true },
    category: { type: String, enum: ['commercial', 'residential', 'exterior'], required: true },
    order: { type: Number, default: 0 },
    pageNumber: { type: Number, default: 0 },
    description: { type: String, default: '' },
    hero: String,
    renders: [String],
    drawings: [drawingSchema],
    scenes: [drawingSchema],
    sceneGallery: sceneGallerySchema,
    designSets: [designSetSchema],
    // Paste a Kuula (or any 360) share link here later and a "360 Tour" tab appears automatically
    tour360Url: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
