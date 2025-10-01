// src/api/client.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useAuthStore from '../store/auth.store';

const apiClient = axios.create({
  baseURL: 'https://wealthwise-api-k2g8.onrender.com', // <-- Replace with your actual base URL
  timeout: 10000,
});

// Inject token into headers
apiClient.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;
