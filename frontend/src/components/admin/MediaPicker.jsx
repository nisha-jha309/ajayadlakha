import { useEffect, useRef, useState } from 'react';
import { formatFileSize, mediaApi } from '@/services/mediaApi';
import '@/pages/Admin/MediaLibrary.css';

export default function MediaPicker({
  open,
  onClose,
  onSelect,
  multiple = false,
  acceptTypes = ['image', 'svg', 'video', 'pdf'],
  title = 'Select Media',
}) {
  const [tab, setTab] = useState('library'); // 'library' | 'upload'
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState(
    acceptTypes.length === 1 ? acceptTypes[0] : 'all'
  );
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const acceptMime = acceptTypes
    .flatMap((t) => {
      if (t === 'image') return ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
      if (t === 'svg') return ['image/svg+xml'];
      if (t === 'video') return ['video/mp4', 'video/webm', 'video/quicktime'];
      if (t === 'pdf') return ['application/pdf'];
      return [];
    })
    .join(',');

  async function loadLibrary(targetPage = page) {
    setLoading(true);
    setError('');
    try {
      const effectiveType =
        typeFilter === 'all' ? acceptTypes.join(',') : typeFilter;
      const res = await mediaApi.list({
        q: search,
        type: effectiveType,
        page: targetPage,
        limit: 18,
      });
      setItems(res.items || []);
      setPages(res.pages || 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!open) return;
    setSelected([]);
    setTab('library');
    setError('');
    loadLibrary(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open || tab !== 'library') return;
    const t = setTimeout(() => loadLibrary(page), 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, typeFilter, page]);

  if (!open) return null;

  function togglePick(item) {
    if (!multiple) {
      setSelected([item]);
      return;
    }
    setSelected((prev) =>
      prev.some((x) => x._id === item._id)
        ? prev.filter((x) => x._id !== item._id)
        : [...prev, item]
    );
  }

  async function handleFiles(fileList) {
    if (!fileList?.length) return;
    setUploading(true);
    setProgress(0);
    setError('');
    try {
      const res = await mediaApi.upload(fileList, { onProgress: setProgress });
      const uploaded = res.items || [];
      setSelected(multiple ? uploaded : uploaded.slice(0, 1));
      setTab('library');
      setPage(1);
      await loadLibrary(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }

  function handleConfirm() {
    if (!selected.length) return;
    onSelect(multiple ? selected : selected[0]);
    onClose();
  }

  return (
    <div
      className="admin-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="media-modal">
        <div className="media-modal__head">
          <h2>{title}</h2>
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="media-picker-tabs">
          <button
            type="button"
            className={`admin-btn admin-btn--sm${tab === 'library' ? '' : ' admin-btn--ghost'}`}
            onClick={() => setTab('library')}
          >
            Library
          </button>
          <button
            type="button"
            className={`admin-btn admin-btn--sm${tab === 'upload' ? '' : ' admin-btn--ghost'}`}
            onClick={() => setTab('upload')}
          >
            Upload New
          </button>
        </div>

        {error && (
          <div className="admin-alert admin-alert--error" role="alert">
            {error}
          </div>
        )}

        {tab === 'upload' ? (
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
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple={multiple}
              accept={acceptMime}
              hidden
              onChange={(e) => handleFiles(e.target.files)}
            />
            <strong>
              {uploading
                ? `Uploading… ${progress}%`
                : 'Drag & drop files here, or click to select'}
            </strong>
            <div style={{ fontSize: 12, marginTop: 6 }}>
              Accepted: {acceptTypes.join(', ').toUpperCase()}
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
        ) : (
          <>
            <div className="media-toolbar">
              <input
                type="search"
                placeholder="Search media…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
              {acceptTypes.length > 1 && (
                <select
                  value={typeFilter}
                  onChange={(e) => {
                    setTypeFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All allowed types</option>
                  {acceptTypes.map((t) => (
                    <option key={t} value={t}>
                      {t.toUpperCase()}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {loading ? (
              <div className="admin-empty">Loading media…</div>
            ) : items.length === 0 ? (
              <div className="admin-empty">
                No matching media files. Upload one using the &quot;Upload
                New&quot; tab.
              </div>
            ) : (
              <div className="media-grid">
                {items.map((item) => {
                  const isSel = selected.some((x) => x._id === item._id);
                  const previewUrl = item.thumbnailUrl || item.url;
                  return (
                    <div
                      key={item._id}
                      className={`media-tile${isSel ? ' is-selected' : ''}`}
                      onClick={() => togglePick(item)}
                    >
                      <span className="media-tile__badge">{item.mediaType}</span>
                      <div className="media-tile__preview">
                        {item.mediaType === 'image' ||
                        item.mediaType === 'svg' ? (
                          <img src={previewUrl} alt={item.alt || item.title} />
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
                          {formatFileSize(item.size)}
                        </div>
                      </div>
                    </div>
                  );
                })}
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
          </>
        )}

        <div className="admin-form-actions" style={{ marginTop: 18 }}>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="admin-btn"
            disabled={!selected.length}
            onClick={handleConfirm}
          >
            {multiple
              ? `Use Selected (${selected.length})`
              : 'Use Selected File'}
          </button>
        </div>
      </div>
    </div>
  );
}
