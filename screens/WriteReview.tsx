import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { submitReview } from "../api/auth.api";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";
import { colors } from "../components/colors";

type WriteReviewRouteProp = RouteProp<RootStackParamList, "WriteReview">;
type WriteReviewNavProp = NativeStackNavigationProp<RootStackParamList, "WriteReview">;

const WriteReview = () => {

const route = useRoute<WriteReviewRouteProp>();
const navigation = useNavigation<WriteReviewNavProp>();
const { courseId, instructorId } = route.params;


  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!rating) return Alert.alert("Missing rating", "Please select a rating.");
    if (!review.trim()) return Alert.alert("Missing review", "Please write a review.");

    setLoading(true);
    try {
      const payload = { instructorId, courseId, rating, comment: review };
      const res = await submitReview(payload);
      Alert.alert("Success", "Review submitted successfully!");
      setRating(0);
      setReview("");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };


  const renderStars = () => (
    <View style={styles.starsContainer}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.7}>
          <MaterialIcons
            name={star <= rating ? "star" : "star-outline"}
            size={40}
            color={star <= rating ? "#fbbf24" : "#d1d5db"}
            style={{ marginHorizontal: 5 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: "#fff" }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#374151" />
          <Text style={styles.title}>Rate your experience</Text>
        </TouchableOpacity>

        {renderStars()}

        <Text style={[styles.label, { marginTop: 20 }]}>Write your review</Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder="Tell us what you think about the instructor..."
          value={review}
          onChangeText={setReview}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit Review</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default WriteReview;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  starsContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 15,
    height: 140,
    fontSize: 16,
    color: "#111827",
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    marginTop: 30,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
  },
});
