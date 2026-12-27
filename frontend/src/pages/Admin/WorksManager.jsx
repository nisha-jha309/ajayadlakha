import { useEffect, useState } from 'react';
import { worksApi } from '@/services/adminApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import AdminTable from '@/components/admin/AdminTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import MediaField from '@/components/admin/MediaField';
import MoveToPosition from '@/components/admin/MoveToPosition';

const EMPTY_WORK = {
  client: '',
  title: '',
  slug: '',
  category: '',
  span: 'span-4',
  image: '',
  heading: '',
  overview: '',
  capability: '',
  team: '',
  videoPoster: '',
  videoSrc: '',
  posters: [],
  billboard: { src: '', alt: '' },
  portraits: [],
  status: 'draft',
  order: 0,
};

function MediaListEditor({ label, items, onChange }) {
  function updateItem(idx, key, val) {
    const next = items.map((item, i) =>
      i === idx ? { ...item, [key]: val } : item
    );
    onChange(next);
  }

  return (
    <div className="admin-array-box">
      <div className="admin-array-box__head">
        <strong>{label}</strong>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          onClick={() => onChange([...items, { src: '', alt: '' }])}
        >
          + Add image
        </button>
      </div>
      {items.map((item, idx) => (
        <div className="admin-array-row" key={idx}>
          <MediaField
            label="Image"
            value={item.src}
            preview={false}
            onChange={(val) => updateItem(idx, 'src', val)}
          />
          <div className="admin-field">
            <label>Alt text</label>
            <input
              value={item.alt}
              onChange={(e) => updateItem(idx, 'alt', e.target.value)}
            />
          </div>
          <button
            type="button"
            className="admin-btn admin-btn--danger admin-btn--sm"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

function toSlug(val = '') {
  return String(val)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function WorksManager() {
  useDocumentTitle('Works CMS | BrandShaala');
  const PAGE_SIZE = 10;
  const [items, setItems] = useState([]);
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | 'new' | work._id
  const [form, setForm] = useState(EMPTY_WORK);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load(nextSort = sortDir) {
    setLoading(true);
    try {
      const res = await worksApi.list(nextSort);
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
    setForm({ ...EMPTY_WORK, order: items.length + 1 });
    setEditing('new');
  }

  function startEdit(item) {
    setError('');
    setNotice('');
    setForm({
      ...EMPTY_WORK,
      ...item,
      posters: item.posters || [],
      portraits: item.portraits || [],
      billboard: item.billboard || { src: '', alt: '' },
    });
    setEditing(item._id);
  }

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setNotice('');
    setSaving(true);
    const payload = {
      ...form,
      slug: form.slug.trim() || toSlug(form.title),
      order: Number(form.order) || 0,
      posters: (form.posters || []).filter((item) => item?.src?.trim()),
      portraits: (form.portraits || []).filter((item) => item?.src?.trim()),
    };
    try {
      if (editing === 'new') {
        await worksApi.create(payload);
        setNotice('Work item created.');
      } else {
        await worksApi.update(editing, payload);
        setNotice('Work item updated.');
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
      await worksApi.remove(deleteTarget._id);
      setDeleteTarget(null);
      setNotice('Work item deleted.');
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
      await worksApi.update(item._id, { status });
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
      const res = await worksApi.move(item._id, parsed, sortDir);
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
    { key: 'client', label: 'Client' },
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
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
          <h1>Works Management</h1>
          <p>Manage case study listing cards, detail media, status, and order.</p>
        </div>
        {!editing && (
          <button type="button" className="admin-btn" onClick={startCreate}>
            + Add Work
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
              <label>Client *</label>
              <input
                required
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
              />
            </div>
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
              <label>Display Order (use ↑ / ↓ in table to reorder)</label>
              <input
                type="number"
                value={form.order}
                readOnly
                disabled
              />
            </div>
            <div className="admin-field">
              <label>Category *</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Grid Span</label>
              <select
                value={form.span}
                onChange={(e) => setForm({ ...form, span: e.target.value })}
              >
                <option value="span-2">span-2 (Narrow)</option>
                <option value="span-4">span-4 (Medium)</option>
                <option value="span-6">span-6 (Wide)</option>
              </select>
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
          </div>

          <MediaField
            label="Listing Card Image URL"
            value={form.image}
            onChange={(val) => setForm({ ...form, image: val })}
          />

          <hr style={{ border: 0, borderTop: '1px solid #e7eeeb' }} />

          <div className="admin-field">
            <label>Detail Heading</label>
            <input
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>Overview</label>
            <textarea
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
            />
          </div>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Capability</label>
              <input
                value={form.capability}
                onChange={(e) =>
                  setForm({ ...form, capability: e.target.value })
                }
              />
            </div>
            <div className="admin-field">
              <label>Team</label>
              <input
                value={form.team}
                onChange={(e) => setForm({ ...form, team: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-grid">
            <MediaField
              label="Hero Video"
              value={form.videoSrc}
              acceptTypes={['video']}
              onChange={(val) => setForm({ ...form, videoSrc: val })}
            />
            <MediaField
              label="Video Poster"
              value={form.videoPoster}
              onChange={(val) => setForm({ ...form, videoPoster: val })}
            />
          </div>

          <div className="admin-form-grid">
            <MediaField
              label="Billboard Image"
              value={form.billboard?.src || ''}
              onChange={(val) =>
                setForm({
                  ...form,
                  billboard: { ...form.billboard, src: val },
                })
              }
            />
            <div className="admin-field">
              <label>Billboard Alt Text</label>
              <input
                value={form.billboard?.alt || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    billboard: { ...form.billboard, alt: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <MediaListEditor
            label="OOH Posters (3-column row)"
            items={form.posters}
            onChange={(posters) => setForm({ ...form, posters })}
          />

          <MediaListEditor
            label="Audience Portraits (2-column row)"
            items={form.portraits}
            onChange={(portraits) => setForm({ ...form, portraits })}
          />

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn" disabled={saving}>
              {saving ? 'Saving…' : 'Save Work'}
            </button>
          </div>
        </form>
      ) : loading ? (
        <div className="admin-empty">Loading works…</div>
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
            emptyText='No works yet. Click "+ Add Work" to create the first case study.'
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
        title="Delete work item?"
        message={`This will permanently remove "${deleteTarget?.title || ''}".`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
