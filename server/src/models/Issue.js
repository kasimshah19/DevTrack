import mongoose from 'mongoose';
import {
  ISSUE_TYPES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
  PRIORITY_RANK,
} from '../constants/issue.constants.js';

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    type: {
      type: String,
      enum: ISSUE_TYPES,
      default: 'bug',
    },
    priority: {
      type: String,
      enum: ISSUE_PRIORITIES,
      default: 'medium',
    },
    // Numeric rank stored alongside priority so sorting by priority uses a simple indexable field.
    priorityRank: {
      type: Number,
      default: PRIORITY_RANK.medium,
      select: false,
    },
    status: {
      type: String,
      enum: ISSUE_STATUSES,
      default: 'open',
    },
    resolutionNote: {
      type: String,
      trim: true,
      maxlength: [1000, 'Resolution note cannot exceed 1000 characters'],
      default: null,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.priorityRank;
        return ret;
      },
    },
  }
);

// Keep priorityRank synchronized with priority on create and save.
issueSchema.pre('save', function syncPriorityRank(next) {
  this.priorityRank = PRIORITY_RANK[this.priority] ?? PRIORITY_RANK.medium;
  next();
});

// Single-field indexes for status, priority, and type filter queries.
issueSchema.index({ status: 1 });
issueSchema.index({ priority: 1 });
issueSchema.index({ type: 1 });
// Default list ordering (newest first) and priority-based sorting.
issueSchema.index({ createdAt: -1 });
issueSchema.index({ priorityRank: -1, createdAt: -1 });
// Supports "My issues" filtered by status.
issueSchema.index({ createdBy: 1, status: 1 });
// Supports dashboard "resolved this week" range queries.
issueSchema.index({ resolvedAt: -1 });

export const Issue = mongoose.model('Issue', issueSchema);
