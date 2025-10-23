// src/api/reviewApi.js
import apiClient from "../api/client"; // centralized client with token

export const submitReview = async (data) => {
  console.log("🚀 Sending review payload:", data);
  try {
    const res = await apiClient.post("/api/review", data);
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
    const response = await apiClient.get(`/api/review/course/${courseId}`);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching reviews:", error.response?.data || error.message);
    throw error.response?.data || { message: "Network error" };
  }
};