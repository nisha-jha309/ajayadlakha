import { ALLOWED_SECTION_KEYS } from '../models/HomepageSection.js';

export function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function validateLogin(body = {}) {
  const errors = [];
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (!email || !email.includes('@')) {
    errors.push('A valid email address is required.');
  }
  if (!password) {
    errors.push('Password is required.');
  }

  return { errors, email, password };
}

export function validateWorkPayload(body = {}, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.client !== undefined) {
    const client = String(body.client || '').trim();
    if (!client) errors.push('Client name is required.');
    else data.client = client;
  }

  if (!partial || body.title !== undefined) {
    const title = String(body.title || '').trim();
    if (!title) errors.push('Title is required.');
    else data.title = title;
  }

  if (!partial || body.slug !== undefined) {
    const rawSlug =
      String(body.slug || '').trim() || String(body.title || '').trim();
    const slug = slugify(rawSlug);
    if (!slug) errors.push('Slug could not be generated from title.');
    else data.slug = slug;
  }

  if (!partial || body.category !== undefined) {
    const category = String(body.category || '').trim();
    if (!category) errors.push('Category is required.');
    else data.category = category;
  }

  if (body.span !== undefined) {
    if (!['span-2', 'span-4', 'span-6'].includes(body.span)) {
      errors.push('Invalid grid span.');
    } else {
      data.span = body.span;
    }
  }

  if (body.status !== undefined) {
    if (!['draft', 'published'].includes(body.status)) {
      errors.push('Invalid status.');
    } else {
      data.status = body.status;
    }
  }

  if (body.order !== undefined) {
    const order = Number(body.order);
    if (!Number.isFinite(order)) errors.push('Order must be a number.');
    else data.order = order;
  }

  for (const field of [
    'image',
    'heading',
    'overview',
    'capability',
    'team',
    'videoPoster',
    'videoSrc',
  ]) {
    if (body[field] !== undefined) data[field] = String(body[field] || '').trim();
  }

  for (const arrField of ['posters', 'portraits']) {
    if (body[arrField] !== undefined) {
      if (!Array.isArray(body[arrField])) {
        errors.push(`${arrField} must be an array.`);
      } else {
        data[arrField] = body[arrField]
          .map((item) => ({
            src: String(item?.src || '').trim(),
            alt: String(item?.alt || '').trim(),
          }))
          .filter((item) => Boolean(item.src));
      }
    }
  }

  if (body.billboard !== undefined) {
    data.billboard = {
      src: String(body.billboard?.src || '').trim(),
      alt: String(body.billboard?.alt || '').trim(),
    };
  }

  return { errors, data };
}

export function validateBlogPayload(body = {}, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.title !== undefined) {
    const title = String(body.title || '').trim();
    if (!title) errors.push('Title is required.');
    else data.title = title;
  }

  if (!partial || body.slug !== undefined) {
    const rawSlug =
      String(body.slug || '').trim() || String(body.title || '').trim();
    const slug = slugify(rawSlug);
    if (!slug) errors.push('Slug could not be generated from title.');
    else data.slug = slug;
  }

  const CATEGORY_LABELS = {
    foundation: 'Foundation',
    positioning: 'Positioning',
    identity: 'Identity',
  };

  if (!partial || body.category !== undefined) {
    if (!['foundation', 'positioning', 'identity'].includes(body.category)) {
      errors.push('Category must be foundation, positioning, or identity.');
    } else {
      data.category = body.category;
      data.categoryLabel = CATEGORY_LABELS[body.category];
    }
  }

  if (!partial || body.coverImage !== undefined) {
    const coverImage = String(body.coverImage || '').trim();
    if (!coverImage) {
      errors.push('Cover image is required.');
    } else {
      data.coverImage = coverImage;
    }
  }

  if (body.status !== undefined) {
    if (!['draft', 'published'].includes(body.status)) {
      errors.push('Invalid status.');
    } else {
      data.status = body.status;
    }
  }

  if (body.illustrationKey !== undefined) {
    if (
      !['foundation', 'positioning', 'identity', 'custom'].includes(
        body.illustrationKey
      )
    ) {
      errors.push('Invalid illustration key.');
    } else {
      data.illustrationKey = body.illustrationKey;
    }
  }

  if (body.order !== undefined) {
    const order = Number(body.order);
    if (!Number.isFinite(order)) errors.push('Order must be a number.');
    else data.order = order;
  }

  for (const field of [
    'number',
    'date',
    'readTime',
    'excerpt',
    'coverImage',
    'crumbLabel',
    'categorySubtitle',
    'detailReadTime',
    'lead',
    'draftNote',
    'seoTitle',
    'seoDescription',
    'ogImage',
  ]) {
    if (body[field] !== undefined) data[field] = String(body[field] || '').trim();
  }

  if (body.sections !== undefined) {
    if (!Array.isArray(body.sections)) {
      errors.push('Sections must be an array.');
    } else {
      data.sections = body.sections.map((sec, idx) => ({
        id: slugify(sec?.id || `part-${idx + 1}`),
        heading: String(sec?.heading || '').trim(),
        body: String(sec?.body || '').trim(),
      }));
      if (data.sections.some((s) => !s.heading || !s.body)) {
        errors.push('Each blog section requires both a heading and body text.');
      }
    }
  }

  if (body.relatedSlugs !== undefined) {
    if (!Array.isArray(body.relatedSlugs)) {
      errors.push('relatedSlugs must be an array.');
    } else {
      data.relatedSlugs = body.relatedSlugs
        .map((s) => slugify(s))
        .filter(Boolean);
    }
  }

  return { errors, data };
}

export function validateHomepageSectionPayload(key, body = {}) {
  const errors = [];
  if (!ALLOWED_SECTION_KEYS.includes(key)) {
    errors.push(`Unknown homepage section key: ${key}`);
  }

  const data = {};
  if (body.label !== undefined) {
    const label = String(body.label || '').trim();
    if (!label) errors.push('Section label cannot be empty.');
    else data.label = label;
  }

  if (body.visible !== undefined) {
    data.visible = Boolean(body.visible);
  }

  if (body.order !== undefined) {
    const order = Number(body.order);
    if (!Number.isFinite(order)) errors.push('Order must be a number.');
    else data.order = order;
  }

  if (body.content !== undefined) {
    if (
      typeof body.content !== 'object' ||
      body.content === null ||
      Array.isArray(body.content)
    ) {
      errors.push('Section content must be a JSON object.');
    } else {
      data.content = body.content;
    }
  }

  return { errors, data };
}
