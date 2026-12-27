import { Router } from 'express';
import Work from '../models/Work.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateWorkPayload } from '../utils/validators.js';
import {
  moveRecordToPosition,
  normalizeCollectionOrders,
  persistReorder,
  resolveCreateOrder,
} from '../utils/displayOrder.js';

const router = Router();
router.use(requireAdmin);

router.get('/', async (req, res, next) => {
  try {
    await normalizeCollectionOrders(Work);
    const sortDir = req.query.sort === 'desc' ? -1 : 1;
    const items = await Work.find().sort({ order: sortDir, createdAt: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/reorder', async (req, res, next) => {
  try {
    await persistReorder(Work, req.body?.orderedIds);
    const items = await Work.find().sort({ order: 1, createdAt: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/move', async (req, res, next) => {
  try {
    const targetOrder = await moveRecordToPosition(
      Work,
      req.params.id,
      req.body?.position
    );
    const sortDir = req.query.sort === 'desc' ? -1 : 1;
    const items = await Work.find().sort({ order: sortDir, createdAt: 1 });
    res.json({ items, position: targetOrder });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await Work.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Work item not found.' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { errors, data } = validateWorkPayload(req.body);
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    data.order = await resolveCreateOrder(Work, req.body?.order);
    const item = await Work.create(data);
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { errors, data } = validateWorkPayload(req.body, { partial: true });
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const requestedOrder = req.body?.order;
    delete data.order;

    const item = await Work.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: 'Work item not found.' });

    if (requestedOrder !== undefined && requestedOrder !== '') {
      await moveRecordToPosition(Work, req.params.id, requestedOrder);
    }

    const refreshed = await Work.findById(req.params.id);
    res.json({ item: refreshed });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Work.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Work item not found.' });
    await normalizeCollectionOrders(Work);
    res.json({ message: 'Work item deleted.' });
  } catch (err) {
    next(err);
  }
});

export default router;
