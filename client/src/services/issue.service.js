import api from './api.js';

export async function getIssues(params = {}, signal) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
  );
  const response = await api.get('/issues', { params: cleanParams, signal });
  return response.data;
}

export async function getIssue(id, signal) {
  const response = await api.get(`/issues/${id}`, { signal });
  return response.data;
}

export async function createIssue(data) {
  const response = await api.post('/issues', data);
  return response.data;
}

export async function updateIssue(id, data) {
  const response = await api.patch(`/issues/${id}`, data);
  return response.data;
}

export async function deleteIssue(id) {
  const response = await api.delete(`/issues/${id}`);
  return response.data;
}

export async function changeIssueStatus(id, payload) {
  const response = await api.patch(`/issues/${id}/status`, payload);
  return response.data;
}
