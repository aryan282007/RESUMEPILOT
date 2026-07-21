import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const authAPI = {
  login: async (email, password) => {
    const response = await axiosInstance.post('/api/auth/login', { email, password });
    return response.data;
  },

  register: async (username, email, password) => {
    const response = await axiosInstance.post('/api/auth/register', { username, email, password });
    return response.data;
  },

  logout: async () => {
    const response = await axiosInstance.get('/api/auth/logout');
    return response.data;
  },

  getme: async () => {
    const response = await axiosInstance.get('/api/auth/get-me');
    return response.data;
  },
};