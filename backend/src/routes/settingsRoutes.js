import { Router } from 'express';
import SiteSettings from '../models/SiteSettings.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
router.use(requireAdmin);

router.get('/', async (_req, res, next) => {
  try {
    const item = await SiteSettings.findOne({ key: 'global' }).lean();
    res.json({
      item: item || {
        key: 'global',
        whatsappNumber: '',
        contactPhone: '',
        contactEmail: '',
      },
    });
  } catch (err) {
    next(err);
  }
});

router.put('/', async (req, res, next) => {
  try {
    const whatsappNumber = String(req.body?.whatsappNumber || '').trim();
    const contactPhone = String(req.body?.contactPhone || '').trim();
    const contactEmail = String(req.body?.contactEmail || '').trim();

    if (contactEmail && !contactEmail.includes('@')) {
      return res.status(400).json({ error: 'Invalid contact email address.' });
    }

    const item = await SiteSettings.findOneAndUpdate(
      { key: 'global' },
      {
        $set: { whatsappNumber, contactPhone, contactEmail },
        $setOnInsert: { key: 'global' },
      },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

export default router;
