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

  // =============================
  // 🆕 MONIFFY-SPECIFIC FUNCTIONS
  // =============================

  /**
   * Create Moniffy sub-account for instructor
   * @returns {Promise<{success: boolean, bankDetails?: object, subAccountCode?: string, message?: string}>}
   */
  async createMonnifySubaccount() {
    try {
      const response = await apiClient.post("/api/payment/create-moniffy-subaccount");
      return {
        success: true,
        bankDetails: response.data.bankDetails,
        subAccountCode: response.data.subAccountCode,
        message: response.data.message,
      };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create Moniffy sub-account";
      return { success: false, message };
    }
  }

  /**
   * Get list of supported banks
   * @returns {Promise<Array>}
   */
  async getBanks() {
    try {
      const response = await apiClient.get("/api/payment/banks");
      return response.data || [];
    } catch (error) {
      console.error("Error fetching banks:", error);
      return [];
    }
  }

  /**
   * Verify bank account details
   * @param {string} bankCode - Bank code
   * @param {string} accountNumber - Account number
   * @returns {Promise<{success: boolean, accountName?: string, message?: string}>}
   */
  async verifyBankAccount(bankCode, accountNumber) {
    try {
      const response = await apiClient.post("/api/payment/resolve-account", {
        bankCode,
        accountNumber,
      });
      return {
        success: true,
        accountName: response.data.accountName,
        bankCode: response.data.bankCode,
        accountNumber: response.data.accountNumber,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Account verification failed",
      };
    }
  }

  /**
   * Verify payment status by transaction reference
   * @param {string} transactionReference - Moniffy transaction reference
   * @returns {Promise<object>}
   */
  async verifyPayment(transactionReference) {
    try {
      const response = await apiClient.get(`/api/payment/verify/${transactionReference}`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error("Error verifying payment:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Payment verification failed",
      };
    }
  }

  /**
   * Get instructor's virtual sub-account details
   * @returns {Promise<{success: boolean, subaccountId?: string, bankDetails?: object, message?: string}>}
   */
  async getVirtualSubaccount() {
    try {
      const response = await apiClient.get("/api/instructor/virtual-subaccount");
      return {
        success: true,
        subaccountId: response.data.subaccountId,
        bankDetails: response.data.bankDetails,
        message: response.data.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch virtual account",
      };
    }
  }
}

export default new PaymentService();
