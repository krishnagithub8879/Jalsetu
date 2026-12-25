// Purpose: Defines authentication and profile API routes.
import express from 'express';
import rateLimit from 'express-rate-limit';
import { body } from 'express-validator';
import {
  getMe,
  loginUser,
  registerUser,
  updateMe,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

// Limit login and register attempts to 20 requests per 15-minute window per IP
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many authentication attempts. Please try again later.',
  },
});

router.post(
  '/register',
  authLimiter,
  [
    body('name')
      .isString()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters.'),
    body('email')
      .isString()
      .trim()
      .isEmail()
      .withMessage('Please enter a valid email address.')
      .normalizeEmail(),
    body('password')
      .isString()
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long.'),
  ],
  validate,
  registerUser
);

router.post(
  '/login',
  authLimiter,
  [
    body('email')
      .isString()
      .trim()
      .isEmail()
      .withMessage('Please enter a valid email address.')
      .normalizeEmail(),
    body('password')
      .isString()
      .notEmpty()
      .withMessage('Please enter both email and password.'),
  ],
  validate,
  loginUser
);

router.get('/me', protect, getMe);

router.put(
  '/me',
  protect,
  [
    body('name')
      .isString()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters.'),
  ],
  validate,
  updateMe
);

export default router;
