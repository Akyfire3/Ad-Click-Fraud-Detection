import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const predictService = {
  predictSingle: (data) => api.post('/predict/single', data),
  predictBulk: (formData) => api.post('/predict/bulk', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

export const analyticsService = {
  getModelComparison: () => api.get('/analytics/model-comparison'),
  getFeatureImportance: () => api.get('/analytics/feature-importance'),
  getStats: () => api.get('/analytics/stats'),
};

export default api;
