/**
 * Centralized Display Order helpers for Mongoose models with numeric `order`.
 * Keeps ordering strictly 1-based (1, 2, 3, ... N), sequential, and race-safe.
 */

export function parseStrictOrder(rawValue, maxAllowed) {
  const raw = String(rawValue ?? '').trim();
  if (!/^[1-9]\d*$/.test(raw)) {
    const err = new Error(
      `Display order must be a positive integer between 1 and ${maxAllowed} (no 0 or leading zeros like 01).`
    );
    err.status = 400;
    throw err;
  }

  const order = Number(raw);
  if (order > maxAllowed) {
    const err = new Error(
      `Display order cannot exceed ${maxAllowed} (valid range: 1–${maxAllowed}).`
    );
    err.status = 400;
    throw err;
  }

  return order;
}

/**
 * Ensures every document in the collection has sequential 1..N order values.
 * Safe and idempotent for backward compatibility with legacy 0-based or gapped records.
 */
export async function normalizeCollectionOrders(Model) {
  const items = await Model.find()
    .sort({ order: 1, createdAt: 1 })
    .select('_id order')
    .lean();

  const ops = [];
  items.forEach((doc, idx) => {
    const expected = idx + 1;
    if (doc.order !== expected) {
      ops.push({
        updateOne: {
          filter: { _id: doc._id },
          update: { $set: { order: expected } },
        },
      });
    }
  });

  if (ops.length) {
    await Model.bulkWrite(ops);
  }
}

/**
 * Validates and resolves the display order for a newly created record.
 * Defaults to total + 1 when omitted; rejects duplicate or out-of-range values.
 */
export async function resolveCreateOrder(Model, rawOrder) {
  await normalizeCollectionOrders(Model);
  const total = await Model.countDocuments();
  const maxAllowed = total + 1;

  if (rawOrder === undefined || rawOrder === null || String(rawOrder).trim() === '') {
    return maxAllowed;
  }

  const order = parseStrictOrder(rawOrder, maxAllowed);
  const conflict = await Model.findOne({ order }).select('title').lean();
  if (conflict) {
    const err = new Error(
      `Display order ${order} is already used by "${conflict.title}". Please choose a unique number (next available: ${maxAllowed}).`
    );
    err.status = 409;
    throw err;
  }

  return order;
}

/**
 * Validates a display order update for an existing record.
 * Rejects invalid, out-of-range, or duplicate values.
 */
export async function validateUpdateOrder(Model, id, rawOrder) {
  await normalizeCollectionOrders(Model);
  const total = await Model.countDocuments();
  const order = parseStrictOrder(rawOrder, Math.max(1, total));

  const conflict = await Model.findOne({
    order,
    _id: { $ne: id },
  })
    .select('title')
    .lean();

  if (conflict) {
    const err = new Error(
      `Display order ${order} is already used by "${conflict.title}". Please choose a unique number.`
    );
    err.status = 409;
    throw err;
  }

  return order;
}

/**
 * Persists a full sequential reorder from an ordered array of record IDs (1..N).
 */
export async function persistReorder(Model, orderedIds) {
  if (!Array.isArray(orderedIds) || !orderedIds.length) {
    const err = new Error('orderedIds array is required.');
    err.status = 400;
    throw err;
  }

  const uniqueIds = new Set(orderedIds.map(String));
  if (uniqueIds.size !== orderedIds.length) {
    const err = new Error('orderedIds contains duplicate entries.');
    err.status = 400;
    throw err;
  }

  const total = await Model.countDocuments();
  if (orderedIds.length !== total) {
    const err = new Error(
      'Reorder list is out of sync with the database. Please refresh and try again.'
    );
    err.status = 409;
    throw err;
  }

  const ops = orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id },
      update: { $set: { order: index + 1 } },
    },
  }));

  await Model.bulkWrite(ops);
}

/**
 * Globally moves a single record to `rawPosition` (1..N) across the complete collection,
 * shifting all intermediate records sequentially with zero gaps or duplicates.
 * Uses a MongoDB transaction when supported (replica set / Atlas), with ordered bulkWrite
 * fallback for standalone local MongoDB instances.
 */
export async function moveRecordToPosition(Model, id, rawPosition) {
  await normalizeCollectionOrders(Model);
  const items = await Model.find()
    .sort({ order: 1, createdAt: 1 })
    .select('_id order')
    .lean();

  const total = items.length;
  if (total === 0) {
    const err = new Error('No records found.');
    err.status = 404;
    throw err;
  }

  const fromIdx = items.findIndex((doc) => String(doc._id) === String(id));
  if (fromIdx === -1) {
    const err = new Error('Record not found.');
    err.status = 404;
    throw err;
  }

  const targetOrder = parseStrictOrder(rawPosition, total);
  const toIdx = targetOrder - 1;

  if (fromIdx === toIdx) {
    return targetOrder;
  }

  const reordered = [...items];
  const [moved] = reordered.splice(fromIdx, 1);
  reordered.splice(toIdx, 0, moved);

  const ops = reordered.map((doc, idx) => ({
    updateOne: {
      filter: { _id: doc._id },
      update: { $set: { order: idx + 1 } },
    },
  }));

  let session;
  try {
    session = await Model.db.startSession();
    await session.withTransaction(async () => {
      await Model.bulkWrite(ops, { session });
    });
  } catch (txErr) {
    if (
      txErr?.code === 20 ||
      String(txErr?.message || '').includes('Transaction numbers')
    ) {
      await Model.bulkWrite(ops);
    } else {
      throw txErr;
    }
  } finally {
    if (session) await session.endSession();
  }

  return targetOrder;
}
