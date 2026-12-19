import { z } from 'zod';
import {
  ISSUE_TYPES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
} from '../constants/issue.constants.js';

const baseIssueFields = {
  title: z
    .string({ required_error: 'Title is required' })
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(120, 'Title cannot exceed 120 characters'),
  description: z
    .string({ required_error: 'Description is required' })
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(5000, 'Description cannot exceed 5000 characters'),
  type: z.enum(ISSUE_TYPES).optional(),
  priority: z.enum(ISSUE_PRIORITIES).optional(),
};

// Reject unknown/system fields (status, resolutionNote, resolvedAt, createdBy) explicitly with 400.
export const createIssueSchema = z.object(baseIssueFields).strict();

export const updateIssueSchema = z
  .object({
    title: baseIssueFields.title.optional(),
    description: baseIssueFields.description.optional(),
    type: baseIssueFields.type,
    priority: baseIssueFields.priority,
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const updateStatusSchema = z
  .object({
    status: z.enum(ISSUE_STATUSES, { required_error: 'Status is required' }),
    resolutionNote: z
      .string()
      .trim()
      .max(1000, 'Resolution note cannot exceed 1000 characters')
      .optional(),
  })
  .strict()
  .refine(
    (data) => {
      if (data.status === 'resolved') {
        return Boolean(data.resolutionNote && data.resolutionNote.trim().length > 0);
      }
      return true;
    },
    {
      message: 'Resolution note is required when resolving an issue',
      path: ['resolutionNote'],
    }
  );

export const listIssuesQuerySchema = z
  .object({
    search: z.string().trim().max(100, 'Search query cannot exceed 100 characters').optional(),
    status: z.enum(ISSUE_STATUSES).optional(),
    priority: z.enum(ISSUE_PRIORITIES).optional(),
    type: z.enum(ISSUE_TYPES).optional(),
    mine: z
      .enum(['true', 'false'])
      .transform((val) => val === 'true')
      .optional(),
    sort: z.enum(['newest', 'oldest', 'priority']).default('newest'),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
  })
  .strict();

export const idParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid issue id'),
});
