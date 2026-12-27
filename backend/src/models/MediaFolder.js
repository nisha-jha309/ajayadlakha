import mongoose from 'mongoose';

const mediaFolderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 100,
    },
  },
  { timestamps: true }
);

export default mongoose.model('MediaFolder', mediaFolderSchema);
