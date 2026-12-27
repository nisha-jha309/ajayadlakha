import { Router } from 'express';
import HomepageSection from '../models/HomepageSection.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateHomepageSectionPayload } from '../utils/validators.js';

const router = Router();
router.use(requireAdmin);

router.get('/', async (_req, res, next) => {
  try {
    const items = await HomepageSection.find().sort({ order: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/reorder', async (req, res, next) => {
  try {
    const orderedKeys = req.body?.orderedKeys;
    if (!Array.isArray(orderedKeys) || !orderedKeys.length) {
      return res.status(400).json({ error: 'orderedKeys array is required.' });
    }

    const ops = orderedKeys.map((key, index) => ({
      updateOne: {
        filter: { key },
        update: { $set: { order: index } },
      },
    }));

    await HomepageSection.bulkWrite(ops);
    const items = await HomepageSection.find().sort({ order: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.put('/:key', async (req, res, next) => {
  try {
    const { key } = req.params;
    const { errors, data } = validateHomepageSectionPayload(key, req.body);
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const item = await HomepageSection.findOneAndUpdate(
      { key },
      { $set: data, $setOnInsert: { key } },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

export default router;
