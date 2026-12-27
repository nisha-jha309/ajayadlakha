import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { Router } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import Media from '../models/Media.js';
import MediaFolder from '../models/MediaFolder.js';
import { requireAdmin } from '../middleware/auth.js';
import { sanitizeSvg } from '../utils/svgSanitizer.js';
import { buildUsageMap } from '../utils/mediaUsage.js';
import { slugify } from '../utils/validators.js';
import {
  deleteFromVercelBlob,
  isBlobMedia,
  isVercelBlobEnabled,
  uploadToVercelBlob,
} from '../utils/vercelBlobStorage.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function getMediaStorageDir() {
  const configured = process.env.MEDIA_STORAGE_DIR;
  return configured
    ? path.resolve(configured)
    : path.resolve(__dirname, '../../uploads');
}

export async function ensureStorageDirs() {
  const root = getMediaStorageDir();
  if (process.env.VERCEL && !process.env.MEDIA_STORAGE_DIR) {
    return root;
  }
  await Promise.all([
    fs.mkdir(path.join(root, 'originals'), { recursive: true }),
    fs.mkdir(path.join(root, 'thumbs'), { recursive: true }),
    fs.mkdir(path.join(root, 'webp'), { recursive: true }),
  ]);
  return root;
}

const MAX_FILE_SIZE_BYTES =
  Number(process.env.MEDIA_MAX_FILE_SIZE_MB || 25) * 1024 * 1024;

const ALLOWED_TYPES = new Map([
  ['image/jpeg', { mediaType: 'image', ext: '.jpg' }],
  ['image/png', { mediaType: 'image', ext: '.png' }],
  ['image/webp', { mediaType: 'image', ext: '.webp' }],
  ['image/gif', { mediaType: 'image', ext: '.gif' }],
  ['image/avif', { mediaType: 'image', ext: '.avif' }],
  ['image/svg+xml', { mediaType: 'svg', ext: '.svg' }],
  ['video/mp4', { mediaType: 'video', ext: '.mp4' }],
  ['video/webm', { mediaType: 'video', ext: '.webm' }],
  ['video/quicktime', { mediaType: 'video', ext: '.mov' }],
  ['application/pdf', { mediaType: 'pdf', ext: '.pdf' }],
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 20,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      const err = new Error(`Unsupported file type: ${file.mimetype}`);
      err.status = 400;
      return cb(err);
    }
    cb(null, true);
  },
});

async function safeUnlink(filePath) {
  if (!filePath) return;
  try {
    await fs.unlink(filePath);
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error('Failed to delete file:', filePath, err.message);
    }
  }
}

async function processAndStoreFile(file, existingBaseName = null) {
  const root = await ensureStorageDirs();
  const typeInfo = ALLOWED_TYPES.get(file.mimetype);
  if (!typeInfo) {
    const err = new Error(`Unsupported file type: ${file.mimetype}`);
    err.status = 400;
    throw err;
  }

  const baseName =
    existingBaseName ||
    `${slugify(path.parse(file.originalname).name || 'media').slice(0, 48)}-${crypto
      .randomBytes(6)
      .toString('hex')}`;
  const filename = `${baseName}${typeInfo.ext}`;
  const originalPath = path.join(root, 'originals', filename);

  let buffer = file.buffer;
  if (typeInfo.mediaType === 'svg') {
    buffer = sanitizeSvg(buffer);
  }

  await fs.writeFile(originalPath, buffer);

  let width = null;
  let height = null;
  let thumbnailUrl = '';
  let webpUrl = '';

  if (typeInfo.mediaType === 'image') {
    try {
      const meta = await sharp(buffer).metadata();
      width = meta.width || null;
      height = meta.height || null;

      const thumbName = `${baseName}-thumb.webp`;
      const thumbPath = path.join(root, 'thumbs', thumbName);
      await sharp(buffer)
        .resize({ width: 420, height: 420, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(thumbPath);
      thumbnailUrl = `/uploads/thumbs/${thumbName}`;

      if (file.mimetype !== 'image/webp' && file.mimetype !== 'image/gif') {
        const webpName = `${baseName}.webp`;
        const webpPath = path.join(root, 'webp', webpName);
        await sharp(buffer).webp({ quality: 82 }).toFile(webpPath);
        webpUrl = `/uploads/webp/${webpName}`;
      }
    } catch (err) {
      console.warn('Sharp image processing skipped:', err.message);
    }
  }

  return {
    originalName: file.originalname,
    filename,
    storedPath: originalPath,
    url: `/uploads/originals/${filename}`,
    thumbnailUrl,
    webpUrl,
    mimeType: file.mimetype,
    mediaType: typeInfo.mediaType,
    size: buffer.length,
    width,
    height,
  };
}

function getDerivedPaths(media) {
  const root = getMediaStorageDir();
  const paths = [media.storedPath];
  if (media.thumbnailUrl) {
    paths.push(path.join(root, 'thumbs', path.basename(media.thumbnailUrl)));
  }
  if (media.webpUrl) {
    paths.push(path.join(root, 'webp', path.basename(media.webpUrl)));
  }
  return paths;
}

const router = Router();
router.use(requireAdmin);

// --- Folders ---
router.get('/folders', async (_req, res, next) => {
  try {
    const folders = await MediaFolder.find().sort({ name: 1 });
    res.json({ items: folders });
  } catch (err) {
    next(err);
  }
});

router.post('/folders', async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    if (!name) return res.status(400).json({ error: 'Folder name is required.' });
    const slug = slugify(name);
    if (!slug) return res.status(400).json({ error: 'Invalid folder name.' });
    const folder = await MediaFolder.create({ name, slug });
    res.status(201).json({ item: folder });
  } catch (err) {
    next(err);
  }
});

router.put('/folders/:id', async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    if (!name) return res.status(400).json({ error: 'Folder name is required.' });
    const slug = slugify(name);
    const folder = await MediaFolder.findByIdAndUpdate(
      req.params.id,
      { $set: { name, slug } },
      { new: true, runValidators: true }
    );
    if (!folder) return res.status(404).json({ error: 'Folder not found.' });
    res.json({ item: folder });
  } catch (err) {
    next(err);
  }
});

router.delete('/folders/:id', async (req, res, next) => {
  try {
    const folder = await MediaFolder.findByIdAndDelete(req.params.id);
    if (!folder) return res.status(404).json({ error: 'Folder not found.' });
    await Media.updateMany(
      { folderId: folder._id },
      { $set: { folderId: null } }
    );
    res.json({ message: 'Folder deleted; files moved to All Files.' });
  } catch (err) {
    next(err);
  }
});

// --- Media Listing (search, filter, sort, paginate, unused) ---
router.get('/', async (req, res, next) => {
  try {
    const {
      q = '',
      type = 'all',
      folderId = 'all',
      unused = 'false',
      sort = 'newest',
      page = '1',
      limit = '24',
    } = req.query;

    const filter = {};
    if (type && type !== 'all') {
      const types = String(type)
        .split(',')
        .map((t) => t.trim())
        .filter((t) => ['image', 'video', 'svg', 'pdf'].includes(t));
      if (types.length) filter.mediaType = { $in: types };
    }

    if (folderId === 'unfiled') {
      filter.folderId = null;
    } else if (folderId && folderId !== 'all') {
      filter.folderId = folderId;
    }

    if (q.trim()) {
      const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { title: regex },
        { originalName: regex },
        { alt: regex },
        { description: regex },
      ];
    }

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      name: { originalName: 1 },
      size: { size: -1 },
    };
    const sortSpec = sortMap[sort] || sortMap.newest;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 24));

    const allMatches = await Media.find(filter).sort(sortSpec).lean();
    const usageMap = await buildUsageMap(allMatches);

    const enriched = allMatches
      .map((item) => {
        const usage = usageMap.get(String(item._id)) || [];
        return { ...item, usageCount: usage.length, usage };
      })
      .filter((item) => (unused === 'true' ? item.usageCount === 0 : true));

    const total = enriched.length;
    const pages = Math.max(1, Math.ceil(total / limitNum));
    const start = (pageNum - 1) * limitNum;
    const items = enriched.slice(start, start + limitNum);

    res.json({ items, total, page: pageNum, pages, limit: limitNum });
  } catch (err) {
    next(err);
  }
});

// --- Upload Multiple Files ---
router.post('/upload', upload.array('files', 20), async (req, res, next) => {
  try {
    const files = req.files || [];
    if (!files.length) {
      return res.status(400).json({ error: 'No files provided.' });
    }

    const folderId =
      req.body?.folderId && req.body.folderId !== 'null'
        ? req.body.folderId
        : null;

    const created = [];
    for (const file of files) {
      const processed = isVercelBlobEnabled()
        ? await uploadToVercelBlob(file, ALLOWED_TYPES.get(file.mimetype))
        : await processAndStoreFile(file);
      const doc = await Media.create({
        ...processed,
        title: path.parse(file.originalname).name,
        folderId,
        createdBy: req.admin?._id || null,
      });
      created.push(doc);
    }

    res.status(201).json({ items: created });
  } catch (err) {
    next(err);
  }
});

// --- Bulk Delete ---
router.post('/bulk-delete', async (req, res, next) => {
  try {
    const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];
    const force = Boolean(req.body?.force);
    if (!ids.length) {
      return res.status(400).json({ error: 'No media IDs provided.' });
    }

    const items = await Media.find({ _id: { $in: ids } });
    const usageMap = await buildUsageMap(items);

    const deleted = [];
    const blocked = [];

    for (const item of items) {
      const usage = usageMap.get(String(item._id)) || [];
      if (usage.length > 0 && !force) {
        blocked.push({
          id: String(item._id),
          title: item.title || item.originalName,
          usageCount: usage.length,
        });
        continue;
      }
      if (isBlobMedia(item)) {
        await deleteFromVercelBlob(item);
      } else {
        await Promise.all(getDerivedPaths(item).map(safeUnlink));
      }
      await Media.deleteOne({ _id: item._id });
      deleted.push(String(item._id));
    }

    res.json({ deleted, blocked });
  } catch (err) {
    next(err);
  }
});

// --- Single Media Details ---
router.get('/:id', async (req, res, next) => {
  try {
    const item = await Media.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ error: 'Media file not found.' });
    const usageMap = await buildUsageMap([item]);
    const usage = usageMap.get(String(item._id)) || [];
    res.json({ item: { ...item, usageCount: usage.length, usage } });
  } catch (err) {
    next(err);
  }
});

// --- Update Metadata ---
router.put('/:id', async (req, res, next) => {
  try {
    const patch = {};
    for (const field of ['title', 'alt', 'description']) {
      if (req.body?.[field] !== undefined) {
        patch[field] = String(req.body[field] || '').trim();
      }
    }
    if (req.body?.folderId !== undefined) {
      patch.folderId =
        req.body.folderId && req.body.folderId !== 'null'
          ? req.body.folderId
          : null;
    }

    const item = await Media.findByIdAndUpdate(
      req.params.id,
      { $set: patch },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: 'Media file not found.' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

// --- Replace File (keeps stable URL/ID when same extension) ---
router.post('/:id/replace', upload.single('file'), async (req, res, next) => {
  try {
    const existing = await Media.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Media file not found.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Replacement file is required.' });
    }

    const existingBase = path.parse(existing.filename).name;
    const wasBlob = isBlobMedia(existing);
    const useBlob = isVercelBlobEnabled();

    let processed;
    if (useBlob) {
      processed = await uploadToVercelBlob(
        req.file,
        ALLOWED_TYPES.get(req.file.mimetype),
        existingBase
      );
      if (wasBlob) await deleteFromVercelBlob(existing);
      else await Promise.all(getDerivedPaths(existing).map(safeUnlink));
    } else {
      const oldPaths = wasBlob ? [] : getDerivedPaths(existing);
      processed = await processAndStoreFile(req.file, existingBase);
      if (wasBlob) {
        await deleteFromVercelBlob(existing);
      } else {
        const newPaths = new Set([
          processed.storedPath,
          processed.thumbnailUrl
            ? path.join(getMediaStorageDir(), 'thumbs', path.basename(processed.thumbnailUrl))
            : '',
          processed.webpUrl
            ? path.join(getMediaStorageDir(), 'webp', path.basename(processed.webpUrl))
            : '',
        ]);
        await Promise.all(
          oldPaths.filter((p) => p && !newPaths.has(p)).map(safeUnlink)
        );
      }
    }

    Object.assign(existing, processed);
    await existing.save();

    res.json({ item: existing });
  } catch (err) {
    next(err);
  }
});

// --- Delete Single File ---
router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Media.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Media file not found.' });

    const force = req.query.force === 'true';
    const usageMap = await buildUsageMap([item]);
    const usage = usageMap.get(String(item._id)) || [];

    if (usage.length > 0 && !force) {
      return res.status(409).json({
        error: `This file is currently used in ${usage.length} place(s). Confirm force delete to remove it.`,
        usage,
      });
    }

    if (isBlobMedia(item)) {
      await deleteFromVercelBlob(item);
    } else {
      await Promise.all(getDerivedPaths(item).map(safeUnlink));
    }
    await Media.deleteOne({ _id: item._id });
    res.json({ message: 'Media file deleted.' });
  } catch (err) {
    next(err);
  }
});

export default router;
