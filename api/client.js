import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigationRef } from '../utils/navigationRef';
import Toast from 'react-native-toast-message';

//const BASE_URL = 'https://9766d0e8c6b2.ngrok-free.app'
const BASE_URL = 'https://wealthwiseedu.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// 🔹 Log outgoing requests & attach token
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
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// 🔹 Log responses & handle expired token
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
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

export default apiClient;
