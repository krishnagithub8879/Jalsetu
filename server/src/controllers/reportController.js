import mongoose from 'mongoose';
import Report, { ISSUE_TYPES, REPORT_STATUSES } from '../models/Report.js';

// Escape regex special characters so user input is matched literally
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * GET /api/reports
 * Supports status, issueType (or type), city (matches city or area), and mine=1 (with valid token).
 */
export async function getReports(req, res, next) {
  try {
    const { status, issueType, type, city, mine } = req.query;

    // Reject object/array query params to prevent NoSQL operator injection
    const stringParams = [status, issueType, type, city, mine];
    if (stringParams.some((val) => val !== undefined && typeof val !== 'string')) {
      return res.status(400).json({ message: 'Invalid query parameter.' });
    }

    const query = {};

    if (status && status.trim()) {
      const cleanStatus = status.trim();
      if (!REPORT_STATUSES.includes(cleanStatus)) {
        return res.status(400).json({ message: 'Invalid status filter.' });
      }
      query.status = cleanStatus;
    }

    const requestedType = (issueType || type || '').trim();
    if (requestedType) {
      if (!ISSUE_TYPES.includes(requestedType)) {
        return res.status(400).json({ message: 'Invalid issue type filter.' });
      }
      query.issueType = requestedType;
    }

    if (city && city.trim()) {
      const safeRegex = new RegExp(escapeRegex(city.trim()), 'i');
      query.$or = [{ city: safeRegex }, { area: safeRegex }];
    }

    // Apply "mine=1" only when a valid authenticated user is attached by optionalAuth
    if (mine === '1' && req.user) {
      const ownerCondition = {
        $or: [{ reportedBy: req.user._id }, { reporterEmail: req.user.email }],
      };

      if (query.$or) {
        query.$and = [{ $or: query.$or }, ownerCondition];
        delete query.$or;
      } else {
        query.$or = ownerCondition.$or;
      }
    }

    const reports = await Report.find(query).sort({ date: -1, createdAt: -1 });
    return res.status(200).json(reports.map((report) => report.toJSON()));
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/reports/stats/summary
 * Returns exact summary counts and chart arrays matching the frontend getStats() shape.
 */
export async function getStatsSummary(_req, res, next) {
  try {
    const [statusAgg, typeAgg] = await Promise.all([
      Report.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Report.aggregate([{ $group: { _id: '$issueType', count: { $sum: 1 } } }]),
    ]);

    const statusCounts = REPORT_STATUSES.reduce((acc, status) => {
      acc[status] = 0;
      return acc;
    }, {});

    statusAgg.forEach((entry) => {
      if (statusCounts[entry._id] !== undefined) {
        statusCounts[entry._id] = entry.count;
      }
    });

    const issueCounts = ISSUE_TYPES.reduce((acc, type) => {
      acc[type] = 0;
      return acc;
    }, {});

    typeAgg.forEach((entry) => {
      if (issueCounts[entry._id] !== undefined) {
        issueCounts[entry._id] = entry.count;
      } else {
        issueCounts.Other += entry.count;
      }
    });

    const total = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

    return res.status(200).json({
      total,
      reported: statusCounts['Reported'],
      inProgress: statusCounts['In Progress'],
      resolved: statusCounts['Resolved'],
      byStatus: REPORT_STATUSES.map((status) => ({
        name: status,
        value: statusCounts[status],
      })),
      byIssueType: ISSUE_TYPES.map((issueType) => ({
        issueType,
        count: issueCounts[issueType],
      })),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/reports/:id
 * Validates ObjectId and returns a single report or 404.
 */
export async function getReportById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    return res.status(200).json(report.toJSON());
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/reports
 * Creates a new report with status "Reported" and reporter derived from req.user.
 */
export async function createReport(req, res, next) {
  try {
    const report = await Report.create({
      title: req.body.title.trim(),
      issueType: req.body.issueType.trim(),
      area: req.body.area.trim(),
      city: req.body.city.trim(),
      description: req.body.description.trim(),
      status: 'Reported',
      reportedBy: req.user._id,
      reporterName: req.user.name,
      reporterEmail: req.user.email,
      date: new Date().toISOString().slice(0, 10),
    });

    return res.status(201).json(report.toJSON());
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/reports/:id/status
 * Admin-only endpoint to transition a report's status.
 */
export async function updateReportStatus(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    const nextStatus = req.body.status?.trim();
    if (!REPORT_STATUSES.includes(nextStatus)) {
      return res.status(400).json({ message: 'Invalid status selected.' });
    }

    const updated = await Report.findByIdAndUpdate(
      id,
      { status: nextStatus },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    return res.status(200).json(updated.toJSON());
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/reports/:id
 * Admin-only endpoint to remove a report.
 */
export async function deleteReport(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    const deleted = await Report.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    return res.status(200).json({ deletedId: id });
  } catch (err) {
    return next(err);
  }
}
