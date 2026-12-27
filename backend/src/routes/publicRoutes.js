import { Router } from 'express';
import Work from '../models/Work.js';
import Blog from '../models/Blog.js';
import HomepageSection from '../models/HomepageSection.js';
import SiteSettings from '../models/SiteSettings.js';
import Lead from '../models/Lead.js';
import BlogComment from '../models/BlogComment.js';
import { sendLeadNotification } from '../utils/mailer.js';

const router = Router();

// Public read-only endpoints — never return drafts or private admin fields.
router.get('/settings', async (_req, res, next) => {
  try {
    const item = await SiteSettings.findOne({ key: 'global' }).lean();
    res.json({
      item: item
        ? {
            whatsappNumber: item.whatsappNumber || '',
            contactPhone: item.contactPhone || '',
            contactEmail: item.contactEmail || '',
          }
        : null,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/homepage', async (_req, res, next) => {
  try {
    const items = await HomepageSection.find().sort({ order: 1 }).lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.get('/works', async (_req, res, next) => {
  try {
    const items = await Work.find({ status: 'published' })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.get('/works/:slug', async (req, res, next) => {
  try {
    const item = await Work.findOne({
      slug: req.params.slug,
      status: 'published',
    }).lean();
    if (!item) return res.status(404).json({ error: 'Work item not found.' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

router.get('/blogs', async (_req, res, next) => {
  try {
    const items = await Blog.find({ status: 'published' })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.get('/blogs/:slug', async (req, res, next) => {
  try {
    const item = await Blog.findOne({
      slug: req.params.slug,
      status: 'published',
    }).lean();
    if (!item) return res.status(404).json({ error: 'Blog post not found.' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

// --- Diagnosis Leads (saves to MongoDB + emails if SMTP is configured) ---
router.post('/leads', async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const company = String(req.body?.company || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const website = String(req.body?.website || '').trim();

    if (!name || !email || !company || !phone) {
      return res
        .status(400)
        .json({ error: 'Name, email, company, and phone are required.' });
    }

    const lead = await Lead.create({ name, email, company, phone, website });

    let emailSent = false;
    try {
      emailSent = await sendLeadNotification(lead);
      if (emailSent) {
        lead.emailSent = true;
        await lead.save();
      }
    } catch (mailErr) {
      console.error('Lead email failed:', mailErr.message);
    }

    res.status(201).json({ item: lead, emailSent });
  } catch (err) {
    next(err);
  }
});

// --- Blog Comments & Votes (persistent in MongoDB) ---
router.get('/blogs/:slug/comments', async (req, res, next) => {
  try {
    const items = await BlogComment.find({
      blogSlug: req.params.slug.toLowerCase(),
    })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.post('/blogs/:slug/comments', async (req, res, next) => {
  try {
    const text = String(req.body?.text || '').trim();
    if (!text) {
      return res.status(400).json({ error: 'Comment text is required.' });
    }
    const name = String(req.body?.name || '').trim() || 'Guest';
    const reaction = String(req.body?.reaction || '').trim();

    const item = await BlogComment.create({
      blogSlug: req.params.slug.toLowerCase(),
      name,
      text,
      reaction,
    });
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
});

router.patch('/comments/:id/vote', async (req, res, next) => {
  try {
    const direction = req.body?.direction;
    const prevVote = req.body?.prevVote || '';
    if (!['up', 'down', ''].includes(direction)) {
      return res.status(400).json({ error: 'Invalid vote direction.' });
    }

    const comment = await BlogComment.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comment not found.' });

    if (prevVote === 'up') comment.up = Math.max(0, comment.up - 1);
    if (prevVote === 'down') comment.down = Math.max(0, comment.down - 1);
    if (direction === 'up') comment.up += 1;
    if (direction === 'down') comment.down += 1;

    await comment.save();
    res.json({ item: comment });
  } catch (err) {
    next(err);
  }
});

export default router;
