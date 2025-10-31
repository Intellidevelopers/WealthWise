import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigationRef } from '../utils/navigationRef'; // we'll create this next
import Toast from 'react-native-toast-message';

const apiClient = axios.create({
  baseURL: 'https://wealthwise-api-k2g8.onrender.com',
  timeout: 10000,
});

// 🔹 Automatically attach token to every request
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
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

// 🔹 Handle expired/invalid token globally
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      console.log('🔴 Token expired or invalid — redirecting to Login...');

      // Remove token from AsyncStorage
      await AsyncStorage.removeItem('token');

      // Optional: show toast before redirect
      Toast.show({
        type: 'error',
        text1: 'Session expired',
        text2: 'Please log in again',
      });

      // Navigate to Login screen (if navigation is ready)
      if (navigationRef.isReady()) {
        navigationRef.navigate('Login');
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
