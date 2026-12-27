import Work from '../models/Work.js';
import Blog from '../models/Blog.js';
import HomepageSection from '../models/HomepageSection.js';

function matchesUrl(candidate, urls) {
  if (!candidate || typeof candidate !== 'string') return false;
  return urls.some((u) => u && candidate.includes(u));
}

function scanObject(obj, urls, prefix = '', hits = []) {
  if (!obj) return hits;
  if (typeof obj === 'string') {
    if (matchesUrl(obj, urls)) hits.push(prefix);
    return hits;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) =>
      scanObject(item, urls, `${prefix}[${idx}]`, hits)
    );
    return hits;
  }
  if (typeof obj === 'object') {
    Object.entries(obj).forEach(([k, v]) => {
      const nextPrefix = prefix ? `${prefix}.${k}` : k;
      scanObject(v, urls, nextPrefix, hits);
    });
  }
  return hits;
}

/**
 * Returns a Map<mediaIdString, Array<{ module, id, label, fields }>>
 * scanning Works, Blogs, and HomepageSection documents.
 */
export async function buildUsageMap(mediaItems) {
  const usageMap = new Map();
  if (!mediaItems.length) return usageMap;

  const [works, blogs, sections] = await Promise.all([
    Work.find().lean(),
    Blog.find().lean(),
    HomepageSection.find().lean(),
  ]);

  for (const media of mediaItems) {
    const urls = [media.url, media.webpUrl, media.thumbnailUrl].filter(Boolean);
    const refs = [];

    for (const work of works) {
      const fields = scanObject(work, urls);
      if (fields.length) {
        refs.push({
          module: 'Work',
          id: String(work._id),
          label: `${work.client} — ${work.title}`,
          fields,
        });
      }
    }

    for (const blog of blogs) {
      const fields = scanObject(blog, urls);
      if (fields.length) {
        refs.push({
          module: 'Blog',
          id: String(blog._id),
          label: blog.title,
          fields,
        });
      }
    }

    for (const sec of sections) {
      const fields = scanObject(sec.content, urls, sec.key);
      if (fields.length) {
        refs.push({
          module: 'Homepage',
          id: sec.key,
          label: sec.label,
          fields,
        });
      }
    }

    usageMap.set(String(media._id), refs);
  }

  return usageMap;
}
