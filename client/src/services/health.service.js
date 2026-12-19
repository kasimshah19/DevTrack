import api from './api.js';

export async function fetchHealth() {
  const response = await api.get('/health');
  return response.data;
}
