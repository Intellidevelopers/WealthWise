// src/api/reviewApi.js
import apiClient from "../api/client"; 

export const submitReview = async (data) => {
  console.log("🚀 Sending review payload:", data);
  try {
    // Changed from /api/review to /api/reviews
    const res = await apiClient.post("/api/reviews", data);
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

export const getReviewsByCourse = async (courseId) => {
  try {
    // Changed from /api/review/course to /api/reviews/course
    const response = await apiClient.get(`/api/review/course/${courseId}`);
    console.log("✅ Reviews fetched:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching reviews:", error.response?.data || error.message);
    throw error.response?.data || { message: "Network error" };
  }
};