// Purpose: Returns validation middleware for consistent request error responses.
import { validationResult } from 'express-validator';

/**
 * Collect express-validator errors and return a consistent 400 { message } response.
 */
export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    return res.status(400).json({ message: firstError.msg });
  }
  return next();
}
