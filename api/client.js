import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const apiClient = axios.create({
  baseURL: 'https://wealthwise-api-k2g8.onrender.com', // your base API URL
  timeout: 10000,
});

// Automatically attach token from AsyncStorage before each request
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token'); // ← now using AsyncStorage only
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    } catch (error) {
      console.error('Error attaching token:', error);
      return config;
    }
  },
  (error) => Promise.reject(error)
);

export default apiClient;
