import apiClient from './client';
import useAuthStore from '../store/auth.store';
import axios from 'axios';

export const login = async (email, password) => {
  const response = await apiClient.post('/api/auth/login', { email, password });
  return response.data;
};

export const signup = async (payload) => {
  const response = await apiClient.post('/api/auth/signup', payload);
  return response.data; // { token, user }
};

export const getProfile = async () => {
  const response = await apiClient.get('/api/auth/profile');
  return response.data;
};

export const fetchUserProfile = async () => {
  const token = useAuthStore.getState().token;

  const res = await axios.get('https://wealthwise-api.onrender.com/api/auth/profile', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data; // ✅ Now it returns the user directly
};

export const fetchCourses = async () => {
  const response = await apiClient.get('/api/courses');
  return response.data; // This should return an array of course objects
};

export const fetchCourseById = async (courseId) => {
  try {
    const response = await apiClient.get(`/api/courses/${courseId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw error;
  }
};

// If you need authenticated course fetching (with user token)
export const fetchCourseByIdWithAuth = async (courseId) => {
  const token = useAuthStore.getState().token;

  try {
    const response = await axios.get(`https://wealthwise-api.onrender.com/api/courses/${courseId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    const response = await axios.get('https://wealthwise-api.onrender.com/api/categories');
    return response.data; // Returns an array of categories
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// src/api/auth.api.js

export const fetchCoursesByCategory = async (categoryId) => {
  const response = await axios.get(`https://wealthwise-api.onrender.com/api/categories/${categoryId}/courses`);
  return response.data;
};
