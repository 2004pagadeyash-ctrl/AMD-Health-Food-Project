import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
});

// Interceptor to attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nutriscan_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const analysisAPI = {
  analyze: (foodName, healthProfile) => api.post('/analyze', { foodName, healthProfile }),
};

export const historyAPI = {
  getHistory: () => api.get('/history'),
  saveHistory: (data) => api.post('/history', data),
  deleteHistory: (id) => api.delete(`/history/${id}`),
};

export default api;
