import { memo, useMemo, useState } from 'react';
import {
  APPROVED_ICON_OPTIONS,
  SiteIcon,
} from '@/components/common/IconRegistry';

const IconPicker = memo(function IconPicker({
  label = 'Icon',
  value = '',
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return APPROVED_ICON_OPTIONS;
    return APPROVED_ICON_OPTIONS.filter(
      (opt) =>
        opt.key.toLowerCase().includes(term) ||
        opt.label.toLowerCase().includes(term)
    );
  }, [query]);

  return (
    <div className="admin-field">
      <label>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 38,
            height: 38,
            border: '1px solid #c6d4cf',
            borderRadius: 6,
            display: 'grid',
            placeItems: 'center',
            background: '#f8faf9',
            color: '#087e70',
            flexShrink: 0,
          }}
        >
          <SiteIcon name={value} size={22} className="" />
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Close Picker' : `Choose Icon (${value || 'none'})`}
        </button>
      </div>

      {open && (
        <div
          style={{
            marginTop: 8,
            padding: 12,
            border: '1px solid #c6d4cf',
            borderRadius: 8,
            background: '#ffffff',
          }}
        >
          <input
            type="search"
            placeholder="Search approved icons…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ marginBottom: 10 }}
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))',
              gap: 8,
              maxHeight: 200,
              overflowY: 'auto',
            }}
          >
            {filtered.map((opt) => {
              const active = opt.key === value;
              return (
                <button
                  key={opt.key}
                  type="button"
                  title={opt.label}
                  onClick={() => {
                    onChange(opt.key);
                    setOpen(false);
                    setQuery('');
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    padding: '8px 6px',
                    borderRadius: 6,
                    border: active
                      ? '2px solid #087e70'
                      : '1px solid #d8e2de',
                    background: active ? '#e7f6f1' : '#ffffff',
                    color: '#142e2c',
                    cursor: 'pointer',
                    fontSize: 11,
                  }}
                >
                  <SiteIcon name={opt.key} size={22} className="" />
                  <span
                    style={{
                      maxWidth: '100%',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {opt.key}
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ fontSize: 12, color: '#526360', gridColumn: '1/-1' }}>
                No matching icons.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export default IconPicker;
