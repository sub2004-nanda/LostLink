import axios from 'axios';

const TOKEN_KEY = 'lostlink_token';
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// A 401 for the token we still hold means the session is over.
api.interceptors.response.use(undefined, (error) => {
  const sent = error.config?.headers?.Authorization;
  const token = getToken();
  if (error.response?.status === 401 && token && sent === `Bearer ${token}`) {
    clearToken();
    window.dispatchEvent(new Event('lostlink:logout'));
  }
  return Promise.reject(error);
});

export const errorMessage = (error) =>
  error.response?.data?.errors?.map((e) => e.message).join('. ') ||
  error.response?.data?.message ||
  'Cannot reach the server. Please try again.';

export default api;
