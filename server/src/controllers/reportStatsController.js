// Purpose: Handles the aggregate report statistics endpoint.
import Report, { ISSUE_TYPES, REPORT_STATUSES } from '../models/Report.js';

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

    const total = Object.values(statusCounts).reduce(
      (sum, count) => sum + count,
      0
    );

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
