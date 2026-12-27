export default function MoveToPosition({
  currentOrder,
  total,
  disabled = false,
  onMove,
}) {
  const orderNum = Number(currentOrder) || 1;
  const isFirst = orderNum <= 1;
  const isLast = orderNum >= total;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap' }}>
      <span
        aria-label={`Display order ${orderNum}`}
        style={{
          minWidth: 26,
          textAlign: 'center',
          fontWeight: 600,
          fontSize: 13.5,
          color: '#142e2c',
        }}
      >
        {orderNum}
      </span>
      <button
        type="button"
        className="admin-btn admin-btn--ghost admin-btn--sm"
        disabled={disabled || isFirst}
        aria-label="Move up one position"
        title="Move up one global position"
        onClick={() => onMove(orderNum - 1)}
      >
        ↑
      </button>
      <button
        type="button"
        className="admin-btn admin-btn--ghost admin-btn--sm"
        disabled={disabled || isLast}
        aria-label="Move down one position"
        title="Move down one global position"
        onClick={() => onMove(orderNum + 1)}
      >
        ↓
      </button>
    </div>
  );
}
