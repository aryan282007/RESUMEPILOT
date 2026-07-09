import axios from 'axios';

const API_BASE_URL = "http://localhost:3000"; // Replace with your backend API base URL

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials : true, // Include cookies in requests
})

export const authAPI = {
  login: async (email, password) => {
    try {
    const response = await axiosInstance.post(`api/auth/login`, { email, password });
    return response.data;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },
  register: async (name, email, password) => {
    try {
      const response = await axiosInstance.post(`api/auth/register`, { name, email, password });
      return response.data;
    } catch (error) {
      console.error("Register error:", error);
      throw error;
    }
  },
  logout: async () => {
    try{
      const response = await axiosInstance.post(`api/auth/logout`);
      return response.data;
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  },
  getme : async () => {
    try{
      const response = await axiosInstance.get(`api/auth/get-me`);
      return response.data;
    } catch (error) {
      console.error("GetMe error:", error);
      throw error;
    }
  }
};