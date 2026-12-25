// Purpose: Verifies JWTs and applies authentication and role guards.
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Extract Bearer token from the Authorization header.
 */
function extractBearerToken(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return token || null;
}

/**
 * Protect middleware: verifies the JWT and reloads the user from MongoDB
 * so deleted or missing accounts are immediately rejected.
 */
export async function protect(req, res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'Account no longer exists.' });
    }

    req.user = user;
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
    }
    return next(err);
  }
}

/**
 * Optional auth middleware: attaches req.user if a valid Bearer token is present,
 * or sets req.user = null for public visitors without failing.
 */
export async function optionalAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    req.user = user || null;
    return next();
  } catch {
    req.user = null;
    return next();
  }
}

/**
 * Admin guard middleware: must run after protect().
 */
export function adminOnly(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required.' });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required.' });
  }
  return next();
}
