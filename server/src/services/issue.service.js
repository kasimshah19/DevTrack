import { Issue } from '../models/Issue.js';
import { ALLOWED_TRANSITIONS, PRIORITY_RANK } from '../constants/issue.constants.js';
import { AppError } from '../utils/AppError.js';
import { escapeRegex } from '../utils/escapeRegex.js';

const CREATOR_FIELDS = 'name email';

const SORT_MAP = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  priority: { priorityRank: -1, createdAt: -1 },
};

function assertOwner(issue, userId) {
  const ownerId = issue.createdBy?._id
    ? issue.createdBy._id.toString()
    : issue.createdBy.toString();
  if (ownerId !== userId.toString()) {
    throw new AppError('You can only modify your own issues', 403);
  }
}

export async function createIssue(userId, data) {
  const priorityRank = PRIORITY_RANK[data.priority] ?? PRIORITY_RANK.medium;
  const issue = await Issue.create({
    ...data,
    priorityRank,
    createdBy: userId,
  });

  await issue.populate('createdBy', CREATOR_FIELDS);
  return issue.toJSON();
}

export async function listIssues(userId, query) {
  const { search, status, priority, type, mine, sort = 'newest', page = 1, limit = 10 } = query;

  const filter = {};
  if (search) {
    filter.title = { $regex: escapeRegex(search), $options: 'i' };
  }
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (type) filter.type = type;
  if (mine) filter.createdBy = userId;

  const skip = (page - 1) * limit;
  const sortOrder = SORT_MAP[sort] || SORT_MAP.newest;

  const [docs, total] = await Promise.all([
    Issue.find(filter)
      .populate('createdBy', CREATOR_FIELDS)
      .sort(sortOrder)
      .skip(skip)
      .limit(limit),
    Issue.countDocuments(filter),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    items: docs.map((doc) => doc.toJSON()),
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
}

export async function getIssueById(id) {
  const issue = await Issue.findById(id).populate('createdBy', CREATOR_FIELDS);
  if (!issue) {
    throw new AppError('Issue not found', 404);
  }
  return issue.toJSON();
}

export async function updateIssue(issueId, userId, data) {
  const issue = await Issue.findById(issueId);
  if (!issue) {
    throw new AppError('Issue not found', 404);
  }

  assertOwner(issue, userId);

  if (issue.status === 'closed') {
    throw new AppError('Closed issues cannot be edited', 409);
  }

  // Explicitly pick editable fields as defense-in-depth against direct service calls.
  const editableFields = ['title', 'description', 'type', 'priority'];
  for (const field of editableFields) {
    if (data[field] !== undefined) {
      issue[field] = data[field];
    }
  }

  await issue.save();
  await issue.populate('createdBy', CREATOR_FIELDS);
  return issue.toJSON();
}

export async function deleteIssue(issueId, userId) {
  const issue = await Issue.findById(issueId);
  if (!issue) {
    throw new AppError('Issue not found', 404);
  }

  assertOwner(issue, userId);
  await issue.deleteOne();
}

export async function changeIssueStatus(issueId, userId, { status, resolutionNote }) {
  const issue = await Issue.findById(issueId);
  if (!issue) {
    throw new AppError('Issue not found', 404);
  }

  assertOwner(issue, userId);

  if (issue.status === status) {
    throw new AppError(`Issue is already ${status}`, 400);
  }

  const allowedNext = ALLOWED_TRANSITIONS[issue.status] || [];
  if (!allowedNext.includes(status)) {
    const allowedText =
      allowedNext.length > 0 ? allowedNext.join(', ') : 'none (terminal state)';
    throw new AppError(
      `Cannot move issue from ${issue.status} to ${status}. Allowed next status: ${allowedText}`,
      409
    );
  }

  issue.status = status;

  if (status === 'resolved') {
    if (!resolutionNote || !resolutionNote.trim()) {
      throw new AppError('Resolution note is required when resolving an issue', 400);
    }
    issue.resolutionNote = resolutionNote.trim();
    issue.resolvedAt = new Date();
  } else if (status === 'in_progress') {
    // Reopening from resolved clears resolvedAt and resolutionNote so stale resolution info is not shown.
    issue.resolvedAt = null;
    issue.resolutionNote = null;
  }

  await issue.save();
  await issue.populate('createdBy', CREATOR_FIELDS);
  return issue.toJSON();
}
