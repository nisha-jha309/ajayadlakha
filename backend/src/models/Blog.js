import mongoose from 'mongoose';

const blogSectionSchema = new mongoose.Schema(
  {
    id: { type: String, trim: true, required: true },
    heading: { type: String, trim: true, required: true },
    body: { type: String, trim: true, required: true },
  },
  { _id: false }
);

const blogSchema = new mongoose.Schema(
  {
    // Listing fields (from Insights.jsx / blogData.jsx)
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 160,
    },
    number: {
      type: String,
      trim: true,
      default: '01',
      maxlength: 10,
    },
    category: {
      type: String,
      enum: ['foundation', 'positioning', 'identity'],
      default: 'foundation',
    },
    categoryLabel: {
      type: String,
      default: 'Foundation',
      trim: true,
      maxlength: 80,
    },
    date: {
      type: String,
      trim: true,
      default: 'Date to be confirmed',
      maxlength: 80,
    },
    readTime: {
      type: String,
      trim: true,
      default: '4 min read (est.)',
      maxlength: 60,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 240,
    },
    excerpt: {
      type: String,
      trim: true,
      default: '',
      maxlength: 500,
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
    },
    illustrationKey: {
      type: String,
      enum: ['foundation', 'positioning', 'identity', 'custom'],
      default: 'foundation',
    },

    // Detail page fields (from BlogDetail.jsx / blogDetailData.jsx)
    crumbLabel: {
      type: String,
      trim: true,
      default: '',
      maxlength: 80,
    },
    categorySubtitle: {
      type: String,
      trim: true,
      default: '',
      maxlength: 140,
    },
    detailReadTime: {
      type: String,
      trim: true,
      default: '1 min read (draft)',
      maxlength: 60,
    },
    lead: {
      type: String,
      trim: true,
      default: '',
      maxlength: 500,
    },
    draftNote: {
      type: String,
      trim: true,
      default: '',
      maxlength: 240,
    },
    sections: {
      type: [blogSectionSchema],
      default: [],
    },
    relatedSlugs: {
      type: [String],
      default: [],
    },

    // SEO metadata
    seoTitle: {
      type: String,
      trim: true,
      default: '',
      maxlength: 180,
    },
    seoDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: 320,
    },
    ogImage: {
      type: String,
      trim: true,
      default: '',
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

blogSchema.index({ order: 1, createdAt: -1 });

export default mongoose.model('Blog', blogSchema);
