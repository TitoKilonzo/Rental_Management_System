import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

// Properties API
export const propertiesAPI = {
  getAll: () => api.get('/properties'),
  getById: (id) => api.get(`/properties/${id}`),
  getUnits: (id) => api.get(`/properties/${id}/units`),
  create: (data) => api.post('/properties', data),
  update: (id, data) => api.put(`/properties/${id}`, data),
  delete: (id) => api.delete(`/properties/${id}`),
};

// Tenants API
export const tenantsAPI = {
  getAll: (params) => api.get('/tenants', { params }),
  getById: (id) => api.get(`/tenants/${id}`),
  create: (data) => api.post('/tenants', data),
  update: (id, data) => api.put(`/tenants/${id}`, data),
  delete: (id) => api.delete(`/tenants/${id}`),
};

// Payments API
export const paymentsAPI = {
  getAll: () => api.get('/payments'),
  create: (data) => api.post('/payments', data),
};

// Water Bills API
export const waterBillsAPI = {
  getAll: () => api.get('/water-bills'),
  create: (data) => api.post('/water-bills', data),
};

// Messages API
export const messagesAPI = {
  getAll: () => api.get('/messages'),
  send: (data) => api.post('/messages', data),
};

// SMS Campaigns API
export const smsCampaignsAPI = {
  getAll: () => api.get('/sms-campaigns'),
  getById: (id) => api.get(`/sms-campaigns/${id}`),
  create: (data) => api.post('/sms-campaigns', data),
  send: (id, data) => api.post(`/sms-campaigns/${id}/send`, data),
  delete: (id) => api.delete(`/sms-campaigns/${id}`),
};

// Employees API
export const employeesAPI = {
  getAll: () => api.get('/employees'),
};

export default api;
