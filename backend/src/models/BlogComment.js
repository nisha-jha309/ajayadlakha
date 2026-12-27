import mongoose from 'mongoose';

const blogCommentSchema = new mongoose.Schema(
  {
    blogSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    name: { type: String, trim: true, default: 'Guest', maxlength: 80 },
    text: { type: String, required: true, trim: true, maxlength: 1500 },
    reaction: { type: String, trim: true, default: '', maxlength: 60 },
    up: { type: Number, default: 0, min: 0 },
    down: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

blogCommentSchema.index({ blogSlug: 1, createdAt: -1 });

export default mongoose.model('BlogComment', blogCommentSchema);
