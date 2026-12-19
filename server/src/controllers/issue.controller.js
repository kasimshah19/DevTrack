import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import * as issueService from '../services/issue.service.js';

export const create = asyncHandler(async (req, res) => {
  const issue = await issueService.createIssue(req.user.id, req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Issue created successfully',
    data: { issue },
  });
});

export const list = asyncHandler(async (req, res) => {
  const result = await issueService.listIssues(req.user.id, req.query);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Issues fetched successfully',
    data: result,
  });
});

export const getOne = asyncHandler(async (req, res) => {
  const issue = await issueService.getIssueById(req.params.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Issue fetched successfully',
    data: { issue },
  });
});

export const update = asyncHandler(async (req, res) => {
  const issue = await issueService.updateIssue(req.params.id, req.user.id, req.body);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Issue updated successfully',
    data: { issue },
  });
});

export const remove = asyncHandler(async (req, res) => {
  await issueService.deleteIssue(req.params.id, req.user.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Issue deleted successfully',
    data: null,
  });
});

export const changeStatus = asyncHandler(async (req, res) => {
  const issue = await issueService.changeIssueStatus(req.params.id, req.user.id, req.body);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Issue status updated',
    data: { issue },
  });
});
