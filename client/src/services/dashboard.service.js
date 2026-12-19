import api from './api.js';

export async function getDashboardStats({ scope = 'all' } = {}, signal) {
  const response = await api.get('/dashboard/stats', {
    params: { scope },
    signal,
  });
  return response.data;
}
