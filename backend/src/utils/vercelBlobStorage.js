import path from 'node:path';
import crypto from 'node:crypto';
import { del, put } from '@vercel/blob';
import sharp from 'sharp';
import { sanitizeSvg } from './svgSanitizer.js';
import { slugify } from './validators.js';

const BLOB_PREFIX = 'blob:';

/**
 * Isolated, removable Vercel Blob storage adapter.
 * Active only when MEDIA_STORAGE_PROVIDER=vercel-blob AND BLOB_READ_WRITE_TOKEN is set.
 * Removing this file and unsetting those env vars restores local disk storage cleanly.
 */
export function isVercelBlobEnabled() {
  return (
    process.env.MEDIA_STORAGE_PROVIDER === 'vercel-blob' &&
    Boolean(process.env.BLOB_READ_WRITE_TOKEN)
  );
}

export function isBlobMedia(media) {
  if (!media) return false;
  return (
    String(media.storedPath || '').startsWith(BLOB_PREFIX) ||
    String(media.url || '').includes('.blob.vercel-storage.com')
  );
}

export async function uploadToVercelBlob(file, typeInfo, existingBaseName = null) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const baseName =
    existingBaseName ||
    `${slugify(path.parse(file.originalname).name || 'media').slice(0, 48)}-${crypto
      .randomBytes(6)
      .toString('hex')}`;
  const filename = `${baseName}${typeInfo.ext}`;

  let buffer = file.buffer;
  if (typeInfo.mediaType === 'svg') {
    buffer = sanitizeSvg(buffer);
  }

  const originalBlob = await put(`media/originals/${filename}`, buffer, {
    access: 'public',
    addRandomSuffix: true,
    contentType: file.mimetype,
    token,
  });

  let width = null;
  let height = null;
  let thumbnailUrl = '';
  let webpUrl = '';

  if (typeInfo.mediaType === 'image') {
    try {
      const meta = await sharp(buffer).metadata();
      width = meta.width || null;
      height = meta.height || null;

      const thumbBuffer = await sharp(buffer)
        .resize({
          width: 420,
          height: 420,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 78 })
        .toBuffer();

      const thumbBlob = await put(
        `media/thumbs/${baseName}-thumb.webp`,
        thumbBuffer,
        {
          access: 'public',
          addRandomSuffix: true,
          contentType: 'image/webp',
          token,
        }
      );
      thumbnailUrl = thumbBlob.url;

      if (file.mimetype !== 'image/webp' && file.mimetype !== 'image/gif') {
        const webpBuffer = await sharp(buffer).webp({ quality: 82 }).toBuffer();
        const webpBlob = await put(`media/webp/${baseName}.webp`, webpBuffer, {
          access: 'public',
          addRandomSuffix: true,
          contentType: 'image/webp',
          token,
        });
        webpUrl = webpBlob.url;
      }
    } catch (err) {
      console.warn('Sharp processing skipped for Blob upload:', err.message);
    }
  }

  return {
    originalName: file.originalname,
    filename,
    storedPath: `${BLOB_PREFIX}${originalBlob.pathname}`,
    url: originalBlob.url,
    thumbnailUrl,
    webpUrl,
    mimeType: file.mimetype,
    mediaType: typeInfo.mediaType,
    size: buffer.length,
    width,
    height,
  };
}

export async function deleteFromVercelBlob(media) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const urls = [media.url, media.thumbnailUrl, media.webpUrl].filter((u) =>
    String(u || '').includes('.blob.vercel-storage.com')
  );
  if (!urls.length) return;
  try {
    await del(urls, { token });
  } catch (err) {
    console.error('Failed to delete Vercel Blob asset(s):', err.message);
  }
}
