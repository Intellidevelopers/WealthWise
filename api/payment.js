// src/services/paymentService.js
import apiClient from "./client";
import * as WebBrowser from "expo-web-browser";


class PaymentService {
  async payForCourse(courseId) {
  try {
    const response = await apiClient.post("/api/payment/pay", { courseId });

    if (response.data?.link) {
      await WebBrowser.openBrowserAsync(response.data.link);
      return { success: true, link: response.data.link, pending: true };
    }

    const backendMessage = response.data?.message || "Payment failed";

    if (backendMessage.includes("Instructor has not connected") || backendMessage.includes("not setup")) {
      return { success: false, reason: "instructor_not_setup", message: backendMessage };
    }

    return { success: false, reason: "payment_failed", message: backendMessage };

  } catch (error) {
    const backendMessage = error.response?.data?.message || error.message || "An error occurred";

    if (backendMessage.includes("Instructor has not connected") || backendMessage.includes("not setup")) {
      return { success: false, reason: "instructor_not_setup", message: backendMessage };
    }

    return { success: false, reason: "payment_failed", message: backendMessage };
  }
}


  async checkEnrollment(courseId) {
    try {
      const response = await apiClient.get(`/api/enrollments/${courseId}`);
      return response.data.enrollment?.paid ?? false;
    } catch (err) {
      console.log("Check enrollment error:", err.message);
      return false;
    }
  }

  async waitForEnrollment(courseId, interval = 3000, timeout = 60000) {
    const start = Date.now();

    return new Promise((resolve) => {
      const poll = async () => {
        const enrolled = await this.checkEnrollment(courseId);
        if (enrolled) return resolve(true);

        if (Date.now() - start > timeout) return resolve(false);

        setTimeout(poll, interval);
      };
      poll();
    });
  }
}

export default new PaymentService();
