import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hn_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('hn_token');
      localStorage.removeItem('hn_user');
      localStorage.removeItem('hn_role');
      window.location.href = '/';
    }
    return Promise.reject(err);
  }
);

export default api;
