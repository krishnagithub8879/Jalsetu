// Purpose: Converts unmatched routes and thrown errors into API responses.
/**
 * Handle unmatched API routes with a clean 404 JSON response.
 */
export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Resource not found.' });
}

/**
 * Centralised error handler returning consistent { message } JSON payloads.
 * Never leaks stack traces in production.
 */
export function errorHandler(err, _req, res, _next) {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request payload is too large.' });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON request body.' });
  }

  if (err.name === 'ValidationError') {
    const firstMessage =
      Object.values(err.errors)[0]?.message || 'Validation failed.';
    return res.status(400).json({ message: firstMessage });
  }

  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Resource not found.' });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: 'An account with this email already exists. Please log in.',
    });
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error.'
      : err.message || 'Internal server error.';

  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  return res.status(statusCode).json({ message });
}
