import { useRef, useState } from 'react';
import { mediaApi } from '@/services/mediaApi';
import MediaPicker from './MediaPicker';

export default function MediaField({
  label,
  value,
  onChange,
  preview = true,
  acceptTypes = ['image', 'svg'],
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const isVideo = acceptTypes.length === 1 && acceptTypes[0] === 'video';

  const acceptMime = acceptTypes
    .flatMap((t) => {
      if (t === 'image')
        return ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
      if (t === 'svg') return ['image/svg+xml'];
      if (t === 'video') return ['video/mp4', 'video/webm', 'video/quicktime'];
      if (t === 'pdf') return ['application/pdf'];
      return [];
    })
    .join(',');

  async function handleQuickUpload(file) {
    if (!file) return;
    setError('');
    setUploading(true);
    setProgress(0);
    try {
      const res = await mediaApi.upload([file], { onProgress: setProgress });
      const uploaded = res.items?.[0];
      if (uploaded?.url) {
        onChange(uploaded.url);
      }
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  return (
    <div className="admin-field">
      <label>{label}</label>

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptMime}
        hidden
        onChange={(e) => handleQuickUpload(e.target.files?.[0])}
      />

      {preview && value && !isVideo && (
        <div className="admin-media-preview">
          <img
            src={value}
            alt={label}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}

      {preview && value && isVideo && (
        <div className="admin-media-preview" style={{ maxWidth: 260 }}>
          <video
            src={value}
            controls
            preload="metadata"
            style={{ width: '100%', display: 'block' }}
          />
        </div>
      )}

      {!preview && value && (
        <div style={{ fontSize: 12, color: '#085f54', fontWeight: 500 }}>
          ✓ {value.split('/').pop()}
        </div>
      )}

      {uploading && (
        <div className="media-progress" style={{ marginTop: 4 }}>
          <div
            className="media-progress__bar"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && (
        <div style={{ fontSize: 12, color: '#991b1b' }} role="alert">
          {error}
        </div>
      )}

      <div className="media-field-actions">
        <button
          type="button"
          className="admin-btn admin-btn--sm"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {uploading
            ? `Uploading… ${progress}%`
            : value
              ? 'Upload New'
              : `Upload ${isVideo ? 'Video' : 'Image'}`}
        </button>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          disabled={uploading}
          onClick={() => setPickerOpen(true)}
        >
          Choose from Library
        </button>
        {value && (
          <button
            type="button"
            className="admin-btn admin-btn--danger admin-btn--sm"
            disabled={uploading}
            onClick={() => onChange('')}
          >
            Remove
          </button>
        )}
      </div>

      <MediaPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        acceptTypes={acceptTypes}
        title={`Select ${label}`}
        onSelect={(file) => {
          onChange(file.url);
        }}
      />
    </div>
  );
}
