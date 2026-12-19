import mongoose from 'mongoose';
import { Issue } from '../models/Issue.js';
import {
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
  ISSUE_TYPES,
} from '../constants/issue.constants.js';

function zeroFillCounts(keys, groupResults) {
  const counts = Object.fromEntries(keys.map((key) => [key, 0]));
  for (const entry of groupResults) {
    if (entry._id in counts) {
      counts[entry._id] = entry.count;
    }
  }
  return counts;
}

export async function getDashboardStats(userId, { scope = 'all' } = {}) {
  const matchStage =
    scope === 'mine' ? { createdBy: new mongoose.Types.ObjectId(userId) } : {};
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  // Use a single $facet aggregation so all counts and recent issues are computed in one DB round trip.
  const pipeline = [
    ...(Object.keys(matchStage).length > 0 ? [{ $match: matchStage }] : []),
    {
      $facet: {
        total: [{ $count: 'count' }],
        byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
        byPriority: [{ $group: { _id: '$priority', count: { $sum: 1 } } }],
        byType: [{ $group: { _id: '$type', count: { $sum: 1 } } }],
        resolvedThisWeek: [
          { $match: { resolvedAt: { $gte: sevenDaysAgo } } },
          { $count: 'count' },
        ],
        recent: [
          { $sort: { createdAt: -1 } },
          { $limit: 5 },
          {
            $lookup: {
              from: 'users',
              localField: 'createdBy',
              foreignField: '_id',
              as: 'creator',
            },
          },
          { $unwind: { path: '$creator', preserveNullAndEmptyArrays: true } },
          {
            $project: {
              _id: 0,
              id: { $toString: '$_id' },
              title: 1,
              status: 1,
              priority: 1,
              type: 1,
              createdAt: 1,
              createdBy: {
                $cond: {
                  if: '$creator._id',
                  then: {
                    id: { $toString: '$creator._id' },
                    name: '$creator.name',
                  },
                  else: null,
                },
              },
            },
          },
        ],
      },
    },
  ];

  const [facetResult] = await Issue.aggregate(pipeline);

  const total = facetResult.total[0]?.count || 0;
  const resolvedThisWeek = facetResult.resolvedThisWeek[0]?.count || 0;

  // Zero-fill missing enum groups so the client always receives a predictable shape.
  const byStatus = zeroFillCounts(ISSUE_STATUSES, facetResult.byStatus);
  const byPriority = zeroFillCounts(ISSUE_PRIORITIES, facetResult.byPriority);
  const byType = zeroFillCounts(ISSUE_TYPES, facetResult.byType);

  const resolutionRate =
    total > 0 ? Number((((byStatus.resolved + byStatus.closed) / total) * 100).toFixed(1)) : 0;

  return {
    scope,
    totals: {
      total,
      open: byStatus.open,
      inProgress: byStatus.in_progress,
      resolved: byStatus.resolved,
      closed: byStatus.closed,
      resolvedThisWeek,
      resolutionRate,
    },
    byStatus,
    byPriority,
    byType,
    recentIssues: facetResult.recent,
    generatedAt: new Date().toISOString(),
  };
}
