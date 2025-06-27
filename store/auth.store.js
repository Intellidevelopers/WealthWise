// src/store/auth.store.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setAuthData: (user, token) => set({ user, token }),
      logout: async () => {
        await AsyncStorage.removeItem('auth-storage'); // Optional: full manual clear
        set({ user: null, token: null });
      },
    }),
    {
      name: 'auth-storage',
      storage: {
        getItem: async (key) => {
          const value = await AsyncStorage.getItem(key);
          return value !== null ? value : null;
        },
        setItem: async (key, value) => {
          // ✅ Ensure it's a string
          await AsyncStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
        },
        removeItem: async (key) => {
          await AsyncStorage.removeItem(key);
        },
      },
    }
  )
);

export default useAuthStore;
