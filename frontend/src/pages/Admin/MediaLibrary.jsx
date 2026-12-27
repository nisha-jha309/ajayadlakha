import { useEffect, useRef, useState } from 'react';
import { formatFileSize, mediaApi } from '@/services/mediaApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import './MediaLibrary.css';

export default function MediaLibrary() {
  useDocumentTitle('Media Library | BrandShaala CMS');

  const [items, setItems] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [selectedIds, setSelectedIds] = useState(new Set());
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  const [activeItem, setActiveItem] = useState(null);
  const [editMeta, setEditMeta] = useState({});
  const [savingMeta, setSavingMeta] = useState(false);
  const [replacing, setReplacing] = useState(false);

  const [confirmState, setConfirmState] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const uploadInputRef = useRef(null);
  const replaceInputRef = useRef(null);

  async function loadMedia(targetPage = page) {
    setLoading(true);
    try {
      const res = await mediaApi.list({
        q: search,
        type: typeFilter,
        sort,
        page: targetPage,
        limit: 24,
      });
      setItems(res.items || []);
      setPages(res.pages || 1);
      setTotal(res.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const t = setTimeout(() => loadMedia(page), 150);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, typeFilter, sort, page]);

  async function handleUpload(fileList) {
    if (!fileList?.length) return;
    setError('');
    setNotice('');
    setUploading(true);
    setProgress(0);
    try {
      const res = await mediaApi.upload(fileList, { onProgress: setProgress });
      setNotice(`Uploaded ${res.items?.length || 0} file(s).`);
      setPage(1);
      await loadMedia(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      setProgress(0);
      if (uploadInputRef.current) uploadInputRef.current.value = '';
    }
  }

  function openDetail(item) {
    setActiveItem(item);
    setEditMeta({
      title: item.title || '',
      alt: item.alt || '',
      description: item.description || '',
    });
  }

  async function handleSaveMeta(e) {
    e.preventDefault();
    if (!activeItem) return;
    setSavingMeta(true);
    setError('');
    try {
      await mediaApi.update(activeItem._id, editMeta);
      setNotice('Media metadata updated.');
      setActiveItem(null);
      await loadMedia(page);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingMeta(false);
    }
  }

  async function handleReplaceFile(file) {
    if (!file || !activeItem) return;
    setReplacing(true);
    setError('');
    try {
      const res = await mediaApi.replace(activeItem._id, file);
      setNotice('File replaced successfully.');
      setActiveItem({ ...activeItem, ...res.item });
      await loadMedia(page);
    } catch (err) {
      setError(err.message);
    } finally {
      setReplacing(false);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  }

  function requestDeleteSingle(item) {
    const inUse = item.usageCount > 0;
    setConfirmState({
      title: inUse ? 'File is currently in use!' : 'Delete media file?',
      message: inUse
        ? `"${item.title || item.originalName}" is referenced in ${item.usageCount} place(s). Deleting it may break images or videos on the site.`
        : `Permanently delete "${item.title || item.originalName}"?`,
      confirmLabel: inUse ? 'Delete Anyway' : 'Delete',
      onConfirm: async () => {
        try {
          await mediaApi.remove(item._id, { force: inUse });
          setNotice('File deleted.');
          setActiveItem(null);
          setSelectedIds((prev) => {
            const next = new Set(prev);
            next.delete(item._id);
            return next;
          });
          await loadMedia(page);
        } catch (err) {
          setError(err.message);
        } finally {
          setConfirmState(null);
        }
      },
    });
  }

  function requestBulkDelete() {
    const ids = Array.from(selectedIds);
    const anyInUse = items.some(
      (i) => selectedIds.has(i._id) && i.usageCount > 0
    );
    setConfirmState({
      title: anyInUse
        ? 'Some selected files are in use!'
        : `Delete ${ids.length} file(s)?`,
      message: anyInUse
        ? 'One or more selected files are referenced in Works, Blogs, or Homepage sections. Confirm to delete them anyway.'
        : `Permanently delete ${ids.length} selected file(s)?`,
      confirmLabel: anyInUse ? 'Delete All Anyway' : 'Delete Selected',
      onConfirm: async () => {
        try {
          const res = await mediaApi.bulkDelete(ids, { force: anyInUse });
          setNotice(`Deleted ${res.deleted?.length || 0} file(s).`);
          setSelectedIds(new Set());
          await loadMedia(1);
        } catch (err) {
          setError(err.message);
        } finally {
          setConfirmState(null);
        }
      },
    });
  }

  function toggleSelect(id, e) {
    e.stopPropagation();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Media Library</h1>
          <p>
            Upload, optimize, and track usage of images, videos, SVGs, and PDFs
            ({total} total).
          </p>
        </div>
        <button
          type="button"
          className="admin-btn"
          onClick={() => uploadInputRef.current?.click()}
        >
          + Upload Files
        </button>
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

      {/* Upload Dropzone */}
      <div
        className={`media-dropzone${dragging ? ' is-dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleUpload(e.dataTransfer.files);
        }}
        onClick={() => uploadInputRef.current?.click()}
      >
        <input
          ref={uploadInputRef}
          type="file"
          multiple
          hidden
          accept="image/*,video/mp4,video/webm,video/quicktime,application/pdf"
          onChange={(e) => handleUpload(e.target.files)}
        />
        <strong>
          {uploading
            ? `Uploading… ${progress}%`
            : 'Drag & drop files here, or click to upload'}
        </strong>
        <div style={{ fontSize: 12, marginTop: 6 }}>
          Supports JPG, PNG, WebP, GIF, AVIF, SVG (sanitized), MP4/WebM/MOV, and
          PDF.
        </div>
        {uploading && (
          <div className="media-progress">
            <div
              className="media-progress__bar"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Main Library Area */}
      <div className="media-toolbar">
        <input
          type="search"
          placeholder="Search by name, title, alt text…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All Types</option>
          <option value="image">Images</option>
          <option value="svg">SVGs</option>
          <option value="video">Videos</option>
          <option value="pdf">PDFs</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="name">Name (A–Z)</option>
          <option value="size">Largest First</option>
        </select>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          onClick={() => setViewMode((v) => (v === 'grid' ? 'list' : 'grid'))}
        >
          {viewMode === 'grid' ? 'List View' : 'Grid View'}
        </button>
      </div>

      {selectedIds.size > 0 && (
        <div className="media-bulk-bar">
          <span>
            <strong>{selectedIds.size}</strong> selected
          </span>
          <div className="admin-row-actions">
            <button
              type="button"
              className="admin-btn admin-btn--ghost admin-btn--sm"
              onClick={() => setSelectedIds(new Set())}
            >
              Clear
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--sm"
              onClick={requestBulkDelete}
            >
              Delete Selected
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="admin-empty">Loading media library…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">No media files found.</div>
      ) : viewMode === 'grid' ? (
        <div className="media-grid">
          {items.map((item) => {
            const isSel = selectedIds.has(item._id);
            const thumb = item.thumbnailUrl || item.url;
            return (
              <div
                key={item._id}
                className={`media-tile${isSel ? ' is-selected' : ''}`}
                onClick={() => openDetail(item)}
              >
                <input
                  type="checkbox"
                  className="media-tile__check"
                  checked={isSel}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => toggleSelect(item._id, e)}
                  aria-label={`Select ${item.title || item.originalName}`}
                />
                <span className="media-tile__badge">{item.mediaType}</span>
                <div className="media-tile__preview">
                  {item.mediaType === 'image' || item.mediaType === 'svg' ? (
                    <img src={thumb} alt={item.alt || item.title} />
                  ) : item.mediaType === 'video' ? (
                    <video src={item.url} muted preload="metadata" />
                  ) : (
                    <span className="media-tile__icon">PDF</span>
                  )}
                </div>
                <div className="media-tile__meta">
                  <div className="media-tile__name">
                    {item.title || item.originalName}
                  </div>
                  <div className="media-tile__sub">
                    {formatFileSize(item.size)} ·{' '}
                    {item.usageCount > 0 ? `Used (${item.usageCount})` : 'Unused'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: 36 }} />
                <th>Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Dimensions</th>
                <th>Usage</th>
                <th>Uploaded</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item._id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => openDetail(item)}
                >
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.has(item._id)}
                      onChange={(e) => toggleSelect(item._id, e)}
                    />
                  </td>
                  <td>{item.title || item.originalName}</td>
                  <td>{item.mediaType.toUpperCase()}</td>
                  <td>{formatFileSize(item.size)}</td>
                  <td>
                    {item.width && item.height
                      ? `${item.width}×${item.height}`
                      : '—'}
                  </td>
                  <td>
                    <span
                      className={`admin-badge admin-badge--${item.usageCount > 0 ? 'published' : 'draft'}`}
                    >
                      {item.usageCount > 0
                        ? `Used (${item.usageCount})`
                        : 'Unused'}
                    </span>
                  </td>
                  <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <div className="media-pagination">
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Media Detail / Edit Metadata Modal */}
      {activeItem && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveItem(null);
          }}
        >
          <div className="media-modal">
            <div className="media-modal__head">
              <h2>File Details</h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setActiveItem(null)}
              >
                Close
              </button>
            </div>

            <div className="media-detail-grid">
              <div>
                <div className="media-detail-preview">
                  {activeItem.mediaType === 'image' ||
                  activeItem.mediaType === 'svg' ? (
                    <img
                      src={activeItem.url}
                      alt={activeItem.alt || activeItem.title}
                    />
                  ) : activeItem.mediaType === 'video' ? (
                    <video src={activeItem.url} controls />
                  ) : (
                    <a href={activeItem.url} target="_blank" rel="noreferrer">
                      Open PDF ↗
                    </a>
                  )}
                </div>

                <div className="media-info-list">
                  <div>
                    <strong>File:</strong> {activeItem.originalName}
                  </div>
                  <div>
                    <strong>Type:</strong> {activeItem.mimeType}
                  </div>
                  <div>
                    <strong>Size:</strong> {formatFileSize(activeItem.size)}
                  </div>
                  {activeItem.width && activeItem.height && (
                    <div>
                      <strong>Dimensions:</strong> {activeItem.width} ×{' '}
                      {activeItem.height} px
                    </div>
                  )}
                  <div>
                    <strong>Uploaded:</strong>{' '}
                    {new Date(activeItem.createdAt).toLocaleString()}
                  </div>
                  <div>
                    <strong>URL:</strong> <code>{activeItem.url}</code>
                  </div>
                  {activeItem.webpUrl && (
                    <div>
                      <strong>Optimized WebP:</strong>{' '}
                      <code>{activeItem.webpUrl}</code>
                    </div>
                  )}
                </div>

                <div className="media-usage-box">
                  <strong>Usage ({activeItem.usageCount || 0}):</strong>
                  {activeItem.usage?.length ? (
                    <ul>
                      {activeItem.usage.map((u, idx) => (
                        <li key={idx}>
                          {u.module}: <strong>{u.label}</strong> (
                          {u.fields.join(', ')})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ margin: '4px 0 0', color: '#526360' }}>
                      Not currently used in any Works, Blogs, or Homepage
                      sections.
                    </p>
                  )}
                </div>
              </div>

              <form
                onSubmit={handleSaveMeta}
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <div className="admin-field">
                  <label>Title</label>
                  <input
                    value={editMeta.title}
                    onChange={(e) =>
                      setEditMeta({ ...editMeta, title: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Alt Text</label>
                  <input
                    value={editMeta.alt}
                    onChange={(e) =>
                      setEditMeta({ ...editMeta, alt: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Description</label>
                  <textarea
                    value={editMeta.description}
                    onChange={(e) =>
                      setEditMeta({ ...editMeta, description: e.target.value })
                    }
                  />
                </div>

                <div className="media-field-actions">
                  <input
                    ref={replaceInputRef}
                    type="file"
                    hidden
                    onChange={(e) => handleReplaceFile(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost admin-btn--sm"
                    disabled={replacing}
                    onClick={() => replaceInputRef.current?.click()}
                  >
                    {replacing ? 'Replacing…' : 'Replace File'}
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn--danger admin-btn--sm"
                    onClick={() => requestDeleteSingle(activeItem)}
                  >
                    Delete File
                  </button>
                </div>

                <div
                  className="admin-form-actions"
                  style={{ marginTop: 'auto' }}
                >
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost"
                    onClick={() => setActiveItem(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-btn"
                    disabled={savingMeta}
                  >
                    {savingMeta ? 'Saving…' : 'Save Metadata'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        confirmLabel={confirmState?.confirmLabel}
        onConfirm={() => confirmState?.onConfirm()}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
}
