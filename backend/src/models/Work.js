import mongoose from 'mongoose';

const mediaItemSchema = new mongoose.Schema(
  {
    src: { type: String, trim: true, default: '' },
    alt: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const workSchema = new mongoose.Schema(
  {
    // Listing card fields (from Work.jsx / workData.js)
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 160,
    },
    client: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    span: {
      type: String,
      enum: ['span-2', 'span-4', 'span-6'],
      default: 'span-4',
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },

    // Detail page fields (from WorkDetails.jsx)
    heading: {
      type: String,
      trim: true,
      default: '',
      maxlength: 260,
    },
    overview: {
      type: String,
      trim: true,
      default: '',
    },
    capability: {
      type: String,
      trim: true,
      default: '',
      maxlength: 200,
    },
    team: {
      type: String,
      trim: true,
      default: '',
      maxlength: 200,
    },
    videoPoster: {
      type: String,
      trim: true,
      default: '',
    },
    videoSrc: {
      type: String,
      trim: true,
      default: '',
    },
    posters: {
      type: [mediaItemSchema],
      default: [],
    },
    billboard: {
      type: mediaItemSchema,
      default: () => ({ src: '', alt: '' }),
    },
    portraits: {
      type: [mediaItemSchema],
      default: [],
    },

    // CMS controls
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

workSchema.index({ order: 1, createdAt: -1 });

export default mongoose.model('Work', workSchema);
