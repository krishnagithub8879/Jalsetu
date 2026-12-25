// Purpose: Defines report listing, detail, creation, update, and delete routes.
import express from 'express';
import { body } from 'express-validator';
import {
  createReport,
  deleteReport,
  getReportById,
  getReports,
  getStatsSummary,
  updateReportStatus,
} from '../controllers/reportController.js';
import { adminOnly, optionalAuth, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { ISSUE_TYPES, REPORT_STATUSES } from '../models/Report.js';

const router = express.Router();

const noStore = (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
};

// Public routes (define /stats/summary BEFORE /:id so "stats" is never treated as an ID)
router.get('/stats/summary', noStore, getStatsSummary);
router.get('/', noStore, optionalAuth, getReports);
router.get('/:id', getReportById);

// Protected citizen/admin submission
router.post(
  '/',
  protect,
  [
    body('title')
      .isString()
      .trim()
      .isLength({ min: 5, max: 150 })
      .withMessage('Title must be between 5 and 150 characters.'),
    body('issueType')
      .isString()
      .trim()
      .isIn(ISSUE_TYPES)
      .withMessage('Please select a valid water issue type.'),
    body('area')
      .isString()
      .trim()
      .isLength({ min: 2, max: 120 })
      .withMessage('Area must be between 2 and 120 characters.'),
    body('city')
      .isString()
      .trim()
      .isLength({ min: 2, max: 80 })
      .withMessage('City must be between 2 and 80 characters.'),
    body('description')
      .isString()
      .trim()
      .isLength({ min: 15, max: 300 })
      .withMessage('Description must be between 15 and 300 characters.'),
  ],
  validate,
  createReport
);

// Admin-only mutations
router.put(
  '/:id/status',
  protect,
  adminOnly,
  [
    body('status')
      .isString()
      .trim()
      .isIn(REPORT_STATUSES)
      .withMessage('Invalid status selected.'),
  ],
  validate,
  updateReportStatus
);

router.delete('/:id', protect, adminOnly, deleteReport);

export default router;
