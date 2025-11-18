import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigationRef } from '../utils/navigationRef'; // we'll create this next
import Toast from 'react-native-toast-message';

const BASE_URL = 'http://wealthwiseedu.com'
// const BASE_URL = 'https://840bb4bdde45.ngrok-free.app'
// const Server_Url = 'http://wealthwiseedu.com'

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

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
