import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { colors } from "../components/colors";
import { MaterialIcons } from "@expo/vector-icons";

const Personalization = ({ navigation }: any) => {
  const [step, setStep] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [currentField, setCurrentField] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    interests: "",
    skills: "",
    education: "",
    goal: "",
  });

  // 🧩 Step navigation
  const handleNext = async () => {
    if (step < 3) return setStep(step + 1);

    if (!formData.interests || !formData.skills || !formData.education || !formData.goal) {
      Alert.alert("Incomplete", "Please fill all fields before proceeding.");
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("userToken");
      if (!token) {
        Alert.alert("Error", "User token not found. Please log in again.");
        return;
      }

      const response = await axios.post(
        "https://wealthwise-api-k2g8.onrender.com/api/auth/personalization",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Alert.alert("Success", response.data.message || "Preferences saved!");
      navigation.replace("Login"); // Redirect to your home or dashboard screen
    } catch (error: any) {
      console.error("Personalization Error:", error.response?.data || error.message);
      Alert.alert("Error", error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => setStep(step - 1);
  const progress = (step / 3) * 100;

  // 🎯 Expanded data lists
  const options = {
    interests: [
      "Web Development",
      "Education",
      "Mobile App Development",
      "Game Development",
      "Blockchain & Web3",
      "UI/UX Design",
      "Graphic Design",
      "Video Editing",
      "Artificial Intelligence",
      "Machine Learning",
      "Cybersecurity",
      "Cloud Computing",
      "Data Science",
      "Software Engineering",
      "Digital Marketing",
      "Entrepreneurship",
      "Finance & Investing",
      "Product Management",
      "Photography",
      "Content Creation",
      "Music Production",
    ],
    skills: [
      "Beginner",
      "Intermediate",
      "Advanced",
      "Expert",
    ],
    education: [
      "High School Student",
      "High School Graduate",
      "Undergraduate (Diploma/Bachelor’s)",
      "Graduate (Master’s)",
      "Postgraduate (PhD)",
      "Vocational/Technical Training",
      "Self-Taught",
      "Other",
    ],
    goal: [
      "Get a Tech Job",
      "Start My Own Business",
      "Improve My Skills",
      "Build a Portfolio",
      "Switch Career",
      "Earn Certificates",
      "Network with Professionals",
      "Personal Development",
      "Freelancing Opportunities",
      "Academic Research",
    ],
  };

  // Modal control
  const openPicker = (field: string) => {
    setCurrentField(field);
    setOpenModal(true);
  };

  const handleSelect = (value: string) => {
    setFormData({ ...formData, [currentField]: value });
    setOpenModal(false);
  };

  const renderPickerButton = (label: string, field: keyof typeof formData) => (
    <TouchableOpacity
      style={styles.pickerButton}
      onPress={() => openPicker(field)}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.pickerText,
          !formData[field] && { color: "#9CA3AF" },
        ]}
      >
        {formData[field] || label}
      </Text>
      <MaterialIcons name="keyboard-arrow-down" size={24} color={colors.primary} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Tell us your Interests</Text>
            <Text style={styles.subtitle}>
              What topics are you most passionate about learning?
            </Text>
            {renderPickerButton("Select your interests", "interests")}
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>What are your Skills?</Text>
            <Text style={styles.subtitle}>
              Choose your current experience level.
            </Text>
            {renderPickerButton("Select skill level", "skills")}
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Your Education & Goal</Text>
            <Text style={styles.subtitle}>
              This helps us recommend better learning paths for you.
            </Text>
            {renderPickerButton("Select education level", "education")}
            {renderPickerButton("Select learning goal", "goal")}
          </View>
        )}
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextButton, loading && { opacity: 0.7 }]}
          onPress={handleNext}
          disabled={loading}
        >
          <Text style={styles.nextText}>
            {loading ? "Saving..." : step === 3 ? "Finish" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Custom Modal Picker */}
      <Modal visible={openModal} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Select {currentField.charAt(0).toUpperCase() + currentField.slice(1)}
            </Text>
            <FlatList
              data={options[currentField as keyof typeof options]}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={() => handleSelect(item)}
                >
                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setOpenModal(false)}
            >
              <Text style={styles.closeText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Personalization;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  progressContainer: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    marginBottom: 30,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: colors.primary,
  },
  scrollContent: {
    flexGrow: 1,
  },
  stepContainer: {
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    marginBottom: 20,
  },
  pickerButton: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pickerText: {
    fontSize: 16,
    color: "#111827",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  backButton: {
    flex: 1,
    backgroundColor: "#E5E7EB",
    paddingVertical: 14,
    borderRadius: 10,
    marginRight: 10,
  },
  nextButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
  },
  nextText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  backText: {
    color: "#374151",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFF",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "60%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 15,
  },
  optionItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  optionText: {
    fontSize: 16,
    color: "#111827",
  },
  closeButton: {
    marginTop: 15,
    paddingVertical: 12,
    alignItems: "center",
  },
  closeText: {
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "600",
  },
});
