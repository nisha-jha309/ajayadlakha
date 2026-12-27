export function errorHandler(err, req, res, _next) {
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res
      .status(409)
      .json({ error: `A record with that ${field} already exists.` });
  }

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    return res
      .status(400)
      .json({ error: messages.join(' ') || 'Validation failed.' });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid resource ID.' });
  }

  console.error('Server error:', err);
  res.status(err.status || 500).json({
    error: err.status ? err.message : 'Internal server error.',
  });
}
