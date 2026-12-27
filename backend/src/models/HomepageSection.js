import mongoose from 'mongoose';

export const ALLOWED_SECTION_KEYS = [
  'hero',
  'trust',
  'challenge',
  'diagnosis',
  'benefits',
  'framework',
  'manual',
  'about',
  'book',
  'testimonials',
  'insights',
  'contact',
];

const homepageSectionSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: ALLOWED_SECTION_KEYS,
    },
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    visible: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

homepageSectionSchema.index({ order: 1 });

export default mongoose.model('HomepageSection', homepageSectionSchema);
