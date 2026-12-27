import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true, trim: true, maxlength: 260 },
    filename: { type: String, required: true, unique: true, trim: true },
    storedPath: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    thumbnailUrl: { type: String, trim: true, default: '' },
    webpUrl: { type: String, trim: true, default: '' },
    mimeType: { type: String, required: true, trim: true },
    mediaType: {
      type: String,
      required: true,
      enum: ['image', 'video', 'svg', 'pdf'],
    },
    size: { type: Number, required: true, min: 0 },
    width: { type: Number, default: null },
    height: { type: Number, default: null },
    title: { type: String, trim: true, default: '', maxlength: 200 },
    alt: { type: String, trim: true, default: '', maxlength: 260 },
    description: { type: String, trim: true, default: '', maxlength: 600 },
    folderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MediaFolder',
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
  },
  { timestamps: true }
);

mediaSchema.index({ mediaType: 1, createdAt: -1 });
mediaSchema.index({ folderId: 1, createdAt: -1 });
mediaSchema.index({ title: 'text', originalName: 'text', alt: 'text' });

export default mongoose.model('Media', mediaSchema);
