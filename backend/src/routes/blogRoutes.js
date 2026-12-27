import { Router } from 'express';
import Blog from '../models/Blog.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateBlogPayload } from '../utils/validators.js';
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
    await normalizeCollectionOrders(Blog);
    const sortDir = req.query.sort === 'desc' ? -1 : 1;
    const items = await Blog.find().sort({ order: sortDir, createdAt: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/reorder', async (req, res, next) => {
  try {
    await persistReorder(Blog, req.body?.orderedIds);
    const items = await Blog.find().sort({ order: 1, createdAt: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/move', async (req, res, next) => {
  try {
    const targetOrder = await moveRecordToPosition(
      Blog,
      req.params.id,
      req.body?.position
    );
    const sortDir = req.query.sort === 'desc' ? -1 : 1;
    const items = await Blog.find().sort({ order: sortDir, createdAt: 1 });
    res.json({ items, position: targetOrder });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await Blog.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Blog post not found.' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { errors, data } = validateBlogPayload(req.body);
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    data.order = await resolveCreateOrder(Blog, req.body?.order);
    const item = await Blog.create(data);
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { errors, data } = validateBlogPayload(req.body, { partial: true });
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const requestedOrder = req.body?.order;
    delete data.order;

    const item = await Blog.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: 'Blog post not found.' });

    if (requestedOrder !== undefined && requestedOrder !== '') {
      await moveRecordToPosition(Blog, req.params.id, requestedOrder);
    }

    const refreshed = await Blog.findById(req.params.id);
    res.json({ item: refreshed });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Blog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Blog post not found.' });
    await normalizeCollectionOrders(Blog);
    res.json({ message: 'Blog post deleted.' });
  } catch (err) {
    next(err);
  }
});

export default router;
