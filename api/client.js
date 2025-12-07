import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigationRef } from '../utils/navigationRef';
import Toast from 'react-native-toast-message';

const BASE_URL = 'https://wealthwiseedu.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // ✅ Increased from 10s to 30s
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🔹 Retry logic for failed requests
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ✅ Retry on 502/503/504 errors (server issues)
    if (
      error.response?.status >= 502 &&
      error.response?.status <= 504 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      console.log('⚠️ Server error, retrying in 2s...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      return apiClient(originalRequest);
    }

    if (error.response) {
      console.error('❌ Response error:', {
        url: error.config.url,
        status: error.response.status,
        data: error.response.data,
      });

      if (error.response.status === 401) {
        console.log('🔴 Token expired or invalid — redirecting to Login...');
        await AsyncStorage.removeItem('token');

        Toast.show({
          type: 'error',
          text1: 'Session expired',
          text2: 'Please log in again',
        });

        if (navigationRef.isReady()) {
          navigationRef.navigate('Login');
        }
      }
    } else {
      console.error('❌ Network / Unknown error:', error.message);
    }

    return Promise.reject(error);
  }
);

// 🔹 Attach token to requests
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
      return config;
    } catch (error) {
      console.error('Error attaching token:', error);
      return config;
    }
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

export default apiClient;