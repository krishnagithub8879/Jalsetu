// Purpose: Handles registration, login, current-user, and profile update requests.
import jwt from 'jsonwebtoken';
import Report from '../models/Report.js';
import User from '../models/User.js';

/**
 * Sign a short-lived or configured JWT containing the user's MongoDB id.
 */
function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

/**
 * POST /api/auth/register
 * Creates a standard citizen ("user") account. Role can never be set by the client.
 */
export async function registerUser(req, res, next) {
  try {
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({
        message: 'An account with this email already exists. Please log in.',
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'user',
    });

    const token = signToken(user.id);
    return res.status(201).json({ token, user: user.toJSON() });
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/auth/login
 * Authenticates a user by email and password and returns { token, user }.
 */
export async function loginUser(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user.id);
    return res.status(200).json({ token, user: user.toJSON() });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/auth/me
 * Returns the currently authenticated user.
 */
export function getMe(req, res) {
  return res.status(200).json(req.user.toJSON());
}

/**
 * PUT /api/auth/me
 * Updates only the authenticated user's name (2 to 50 chars).
 * Email and role cannot be changed.
 */
export async function updateMe(req, res, next) {
  try {
    const trimmedName = req.body.name.trim();
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { name: trimmedName },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json(updatedUser.toJSON());
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/users/me/summary
 * Returns the user's profile fields plus counts computed from their submitted reports.
 */
export async function getMySummary(req, res, next) {
  try {
    const userReports = await Report.find({
      reportedBy: req.user._id,
    }).select('status');

    const active = userReports.filter(
      (report) =>
        report.status === 'Reported' || report.status === 'In Progress'
    ).length;
    const resolved = userReports.filter(
      (report) => report.status === 'Resolved'
    ).length;

    const userJson = req.user.toJSON();
    return res.status(200).json({
      id: userJson.id,
      name: userJson.name,
      email: userJson.email,
      role: userJson.role,
      counts: {
        total: userReports.length,
        active,
        resolved,
      },
    });
  } catch (err) {
    return next(err);
  }
}
