import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Injecte automatiquement le token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('wx_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Gère les 401
api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('wx_token');
      localStorage.removeItem('wx_user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);