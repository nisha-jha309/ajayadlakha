import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'global',
    },
    whatsappNumber: {
      type: String,
      trim: true,
      default: '',
      maxlength: 30,
    },
    contactPhone: {
      type: String,
      trim: true,
      default: '',
      maxlength: 40,
    },
    contactEmail: {
      type: String,
      trim: true,
      default: '',
      maxlength: 180,
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteSettings', siteSettingsSchema);
