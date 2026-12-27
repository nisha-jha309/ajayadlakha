import { useEffect, useState } from 'react';
import { blogsApi } from '@/services/adminApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import AdminTable from '@/components/admin/AdminTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import MediaField from '@/components/admin/MediaField';
import MoveToPosition from '@/components/admin/MoveToPosition';

const CATEGORY_LABELS = {
  foundation: 'Foundation',
  positioning: 'Positioning',
  identity: 'Identity',
};

const EMPTY_BLOG = {
  title: '',
  slug: '',
  category: 'foundation',
  date: '',
  readTime: '4 min read (est.)',
  excerpt: '',
  coverImage: '',
  crumbLabel: '',
  categorySubtitle: '',
  detailReadTime: '1 min read (draft)',
  lead: '',
  draftNote: '',
  sections: [],
  relatedSlugs: [],
  seoTitle: '',
  seoDescription: '',
  ogImage: '',
  status: 'draft',
  order: 1,
};

function toSlug(val = '') {
  return String(val)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toDateInputValue(val = '') {
  return /^\d{4}-\d{2}-\d{2}$/.test(val) ? val : '';
}

export default function BlogsManager() {
  useDocumentTitle('Blogs CMS | BrandShaala');
  const PAGE_SIZE = 10;
  const [items, setItems] = useState([]);
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [relatedInput, setRelatedInput] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load(nextSort = sortDir) {
    setLoading(true);
    try {
      const res = await blogsApi.list(nextSort);
      setItems(res.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(sortDir);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortDir]);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedItems = items.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  function startCreate() {
    setError('');
    setNotice('');
    setForm({
      ...EMPTY_BLOG,
      order: items.length + 1,
    });
    setRelatedInput('');
    setEditing('new');
  }

  function startEdit(item) {
    setError('');
    setNotice('');
    setForm({
      ...EMPTY_BLOG,
      ...item,
      date: toDateInputValue(item.date),
      sections: item.sections || [],
      relatedSlugs: item.relatedSlugs || [],
      order: Number.isFinite(item.order) ? item.order : 1,
    });
    setRelatedInput((item.relatedSlugs || []).join(', '));
    setEditing(item._id);
  }

  function updateSection(idx, key, val) {
    const next = form.sections.map((s, i) =>
      i === idx ? { ...s, [key]: val } : s
    );
    setForm({ ...form, sections: next });
  }

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!form.coverImage) {
      setError('Cover image is required. Please upload or choose one.');
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      slug: form.slug.trim() || toSlug(form.title),
      categoryLabel: CATEGORY_LABELS[form.category] || 'Foundation',
      order: Number(form.order) || 0,
      relatedSlugs: relatedInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (editing === 'new') {
        await blogsApi.create(payload);
        setNotice('Blog post created.');
      } else {
        await blogsApi.update(editing, payload);
        setNotice('Blog post updated.');
      }
      setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setError('');
    try {
      await blogsApi.remove(deleteTarget._id);
      setDeleteTarget(null);
      setNotice('Blog post deleted.');
      await load();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    }
  }

  async function toggleStatus(item) {
    setError('');
    try {
      const status = item.status === 'published' ? 'draft' : 'published';
      await blogsApi.update(item._id, { status });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateOrder(item, targetPosition) {
    if (reordering) return;
    const parsed = Number(targetPosition);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > items.length) return;
    if (parsed === item.order) return;
    setError('');
    setNotice('');
    setReordering(true);
    try {
      const res = await blogsApi.move(item._id, parsed, sortDir);
      setItems(res.items || []);
      setNotice(`Moved "${item.title}" to position ${parsed}.`);
    } catch (err) {
      setError(err.message);
      await load(sortDir);
    } finally {
      setReordering(false);
    }
  }

  const columns = [
    {
      key: 'order',
      label: 'Display Order',
      render: (row) => (
        <MoveToPosition
          currentOrder={row.order}
          total={items.length}
          disabled={reordering}
          onMove={(pos) => updateOrder(row, pos)}
        />
      ),
    },
    { key: 'title', label: 'Title' },
    { key: 'categoryLabel', label: 'Category' },
    { key: 'readTime', label: 'Read Time' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span className={`admin-badge admin-badge--${row.status}`}>
          {row.status}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="admin-row-actions">
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            onClick={() => toggleStatus(row)}
          >
            {row.status === 'published' ? 'Unpublish' : 'Publish'}
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--sm"
            onClick={() => startEdit(row)}
          >
            Edit
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--danger admin-btn--sm"
            onClick={() => setDeleteTarget(row)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Blogs Management</h1>
          <p>
            Manage blog listing cards, detail sections, SEO metadata, status,
            and display order.
          </p>
        </div>
        {!editing && (
          <button type="button" className="admin-btn" onClick={startCreate}>
            + Add Blog
          </button>
        )}
      </div>

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="admin-alert admin-alert--success" role="status">
          {notice}
        </div>
      )}

      {editing ? (
        <form className="admin-form" onSubmit={handleSave}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Slug (optional — auto-generated from title)</label>
              <input
                placeholder="auto-generated-from-title"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="foundation">Foundation</option>
                <option value="positioning">Positioning</option>
                <option value="identity">Identity</option>
              </select>
            </div>
            <div className="admin-field">
              <label>Display Order (use ↑ / ↓ in table to reorder)</label>
              <input
                type="number"
                value={form.order}
                readOnly
                disabled
              />
            </div>
            <div className="admin-field">
              <label>Publish Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Read Time (Listing)</label>
              <input
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className="admin-field">
              <label>Related Slugs (comma-separated)</label>
              <input
                placeholder="positioning, identity"
                value={relatedInput}
                onChange={(e) => setRelatedInput(e.target.value)}
              />
            </div>
          </div>

          <div className="admin-field">
            <label>Excerpt</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            />
          </div>

          <MediaField
            label="Cover Image * (Blog image)"
            value={form.coverImage}
            onChange={(val) => setForm({ ...form, coverImage: val })}
          />

          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Breadcrumb Label</label>
              <input
                value={form.crumbLabel}
                onChange={(e) =>
                  setForm({ ...form, crumbLabel: e.target.value })
                }
              />
            </div>
            <div className="admin-field">
              <label>Category Subtitle</label>
              <input
                placeholder="Foundation · BRANDSHAALA"
                value={form.categorySubtitle}
                onChange={(e) =>
                  setForm({ ...form, categorySubtitle: e.target.value })
                }
              />
            </div>
          </div>

          <div className="admin-field">
            <label>Lead Paragraph</label>
            <textarea
              value={form.lead}
              onChange={(e) => setForm({ ...form, lead: e.target.value })}
            />
          </div>

          <div className="admin-array-box">
            <div className="admin-array-box__head">
              <strong>Article Content Sections</strong>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() =>
                  setForm({
                    ...form,
                    sections: [
                      ...form.sections,
                      {
                        id: `part-${form.sections.length + 1}`,
                        heading: '',
                        body: '',
                      },
                    ],
                  })
                }
              >
                + Add section
              </button>
            </div>
            {form.sections.map((sec, idx) => (
              <div
                key={idx}
                className="admin-card"
                style={{ padding: 14, display: 'grid', gap: 10 }}
              >
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Section ID</label>
                    <input
                      value={sec.id}
                      onChange={(e) => updateSection(idx, 'id', e.target.value)}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Section Heading *</label>
                    <input
                      required
                      value={sec.heading}
                      onChange={(e) =>
                        updateSection(idx, 'heading', e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label>Body *</label>
                  <textarea
                    required
                    value={sec.body}
                    onChange={(e) => updateSection(idx, 'body', e.target.value)}
                  />
                </div>
                <div>
                  <button
                    type="button"
                    className="admin-btn admin-btn--danger admin-btn--sm"
                    onClick={() =>
                      setForm({
                        ...form,
                        sections: form.sections.filter((_, i) => i !== idx),
                      })
                    }
                  >
                    Remove section
                  </button>
                </div>
              </div>
            ))}
          </div>

          <hr style={{ border: 0, borderTop: '1px solid #e7eeeb' }} />

          <div className="admin-form-grid">
            <div className="admin-field">
              <label>SEO Title</label>
              <input
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              />
            </div>
            <MediaField
              label="OG Image (social share preview, optional)"
              value={form.ogImage}
              onChange={(val) => setForm({ ...form, ogImage: val })}
            />
          </div>
          <div className="admin-field">
            <label>SEO Description</label>
            <textarea
              value={form.seoDescription}
              onChange={(e) =>
                setForm({ ...form, seoDescription: e.target.value })
              }
            />
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn" disabled={saving}>
              {saving ? 'Saving…' : 'Save Blog'}
            </button>
          </div>
        </form>
      ) : loading ? (
        <div className="admin-empty">Loading blogs…</div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              marginBottom: 12,
              fontSize: 13,
              color: '#526360',
            }}
          >
            <span>
              Use ↑ / ↓ arrows to reorder (1–{items.length}). Showing{' '}
              {pagedItems.length} of {items.length}.
            </span>
            <button
              type="button"
              className="admin-btn admin-btn--ghost admin-btn--sm"
              onClick={() => {
                setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
                setPage(1);
              }}
            >
              Sort Order: {sortDir === 'asc' ? '1 → N (Asc)' : 'N → 1 (Desc)'}
            </button>
          </div>
          <AdminTable
            columns={columns}
            rows={pagedItems}
            emptyText='No blogs yet. Click "+ Add Blog" to create the first post.'
          />
          {totalPages > 1 && (
            <div className="media-pagination">
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Prev
              </button>
              <span>
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete blog post?"
        message={`This will permanently remove "${deleteTarget?.title || ''}".`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
