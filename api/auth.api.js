import apiClient from './client';
import useAuthStore from '../store/auth.store';
import AsyncStorage from '@react-native-async-storage/async-storage';


export const login = async (email, password) => {
  const response = await apiClient.post('/api/auth/login', { email, password, role: 'student' });
  return response.data;
};

export const signup = async (payload) => {
  const response = await apiClient.post('/api/auth/signup', payload);
  return response.data; // { token, user }
};

// export const getProfile = async () => {
//   const response = await apiClient.get('/api/auth/profile');
//   return response.data;
// };

export const fetchUserProfile = async () => {
  try {
    // 🔑 Get persisted auth data from AsyncStorage
    const storedData = await AsyncStorage.getItem('auth-storage');
    if (!storedData) throw new Error('No auth data found');

    // Zustand persist saves as JSON, so parse it
    const parsed = JSON.parse(storedData);
    const token = parsed?.state?.token;

    if (!token) throw new Error('No token found');

    // 🔥 Fetch profile with token
    const res = await apiClient.get('/api/auth/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data; // ✅ return user object
  } catch (err) {
    console.error('Failed to fetch profile:', err);
    throw err;
  }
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
  const res = await apiClient.get(`/api/courses/${courseId}`);
  return res.data;
};


export const fetchCategories = async () => {
  try {
    const response = await apiClient.get('/api/categories');
    return response.data; // Returns an array of categories
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// src/api/auth.api.js

export const fetchCoursesByCategory = async (categoryId) => {
  const response = await apiClient.get(`/api/categories/${categoryId}/courses`);
  return response.data;
};


export const fetchConversations = async () => {
  const res = await apiClient.get('/api/messages/conversations');
  return res.data;
};

export const fetchMessagesInConversation = async (conversationId) => {
  const res = await apiClient.get(`/api/messages/conversations/${conversationId}/messages`);
  return res.data;
};

export const sendMessageToConversation = async (conversationId, text) => {
  const response = await apiClient.post(`/api/messages/conversations/${conversationId}/messages`, { text });
  return response.data;
};


// api/notifications.api.ts
export const fetchUnreadCounts = async () => {
  const res = await apiClient.get('/api/messages/unread-counts');
  return res.data; // [{ conversationId, count }]
};

export const createConversation = async (userId) => {
  const res = await apiClient.post('/api/messages/conversations', { userId });
  return res.data;
};

export const getUserById = async (id) => {
  const res = await apiClient.get(`/api/users/${id}`);
  return res.data;
};

export const enrollInCourse = async (courseId) => {
  const res = await apiClient.post('/api/enrollments', { courseId });
  return res.data;
};

export const checkEnrollmentStatus = async (courseId) => {
  const res = await apiClient.get(`/api/enrollments/${courseId}`);
  return res.data;
};

export const getMyEnrolledCourses = async () => {
  const response = await apiClient.get('/api/enrollments/my-courses');
  return response.data; // You will get an array of enrolled courses
};

export const updateUserProfile = async (profileData) => {
  const token = useAuthStore.getState().token;
  const formData = new FormData();

  Object.entries(profileData).forEach(([key, value]) => {
    if (value) {
      if (key === 'avatar' && typeof value === 'object') {
        console.log('📦 Avatar to upload:', value);
        formData.append('avatar', {
          uri: value.uri,
          name: value.fileName,
          type: value.type,
        });
      } else {
        formData.append(key, value);
      }
    }
  });

  try {
    const res = await apiClient.put(
      '/api/auth/profile',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error('❌ Upload failed:', error.message, error.config, error.response);
    throw error;
  }
};

// src/api/auth.api.js



export const submitQuizResult = async (quizId, answers) => {
  const token = await AsyncStorage.getItem('token');
  const response = await apiClient.post(
    `/api/quizzes/${quizId}/submit`,
    { answers },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
};

export const fetchQuizByCourse = async (courseId) => {
  const res = await apiClient.get(`/api/quizzes/course/${courseId}`);
  return res.data;
};

export const getLessonsByCourse = async (courseId) => {
  const res = await apiClient.get(`/api/lessons/${courseId}`);
  return res.data.lessons;
};


export const deleteAccount = async () => {
  try {
    const storedData = await AsyncStorage.getItem('auth-storage');
    if (!storedData) throw new Error('No auth data found');

    const parsed = JSON.parse(storedData);
    const token = parsed?.state?.token;
    if (!token) throw new Error('No token found');

    const res = await apiClient.delete(
      '/api/auth/delete-account',
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return res.data; // { message: 'Account deleted' }
  } catch (error) {
    console.error('❌ Delete account failed:', error.response?.data || error.message);
    throw error;
  }
};

export const searchCourses = async (query) => {
  try {
    const res = await apiClient.get(`/api/courses/search?q=${encodeURIComponent(query)}`);
    // since backend returns an array directly
    return res.data || [];
  } catch (err) {
    console.error("Error searching courses:", err.response?.data || err.message);
    return [];
  }
};

export const filterCourses = async (filters) => {
  const query = new URLSearchParams();

  if (filters.category) query.append("category", filters.category);
  if (filters.minPrice) query.append("minPrice", String(filters.minPrice));
  if (filters.maxPrice) query.append("maxPrice", String(filters.maxPrice));

  // ✅ Correct: pass query directly, not as q=
  const res = await apiClient.get(`/api/courses/search?${query.toString()}`);
  return res.data || [];
};

export const getActiveLives = async () => {
  try {
    const response = await apiClient.get(`/api/instructor/lives/active`);
    return response.data;
  } catch (error) {
    console.error("Error fetching active lives:", error);
    return [];
  }
};

export const getLiveSession = async (streamKey) => {
  try {
    const response = await apiClient.get(`/api/instructor/live/watch/${streamKey}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching live session:", error.response?.data || error.message);
    throw error;
  }
};

// 🔹 Fetch user personalization data
export const getUserPersonalization = async () => {
  try {
    const response = await apiClient.get("/api/auth/personalization");
    return response.data.personalization; // only return the object
  } catch (error) {
    console.error("Error fetching personalization:", error.response?.data || error.message);
    throw error;
  }
};

export const submitReview = async (data) => {
  console.log("🚀 Sending review payload:", data);
  try {
    const res = await apiClient.post(`/api/review`, data);
    console.log("✅ Server response:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error submitting review:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    throw error.response?.data || { message: "Network error" };
  }
};

export const resendStudentOtp = async (email) => {
  try {
    const response = await apiClient.post('/api/auth/student/resend-otp', {
      email,
    });

    return response.data; 
  } catch (error) {
    console.error("Resend OTP Error:", error.response?.data || error.message);
    throw error;
  }
};

