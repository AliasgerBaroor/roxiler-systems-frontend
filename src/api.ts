import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function errorMessage(err: unknown): string {
  const fallback = 'Something went wrong, please try again';
  if (axios.isAxiosError(err)) return err.response?.data?.message || fallback;
  return fallback;
}

export default api;
