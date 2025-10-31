import React, { useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { colors } from "../components/colors";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../types";

type PaymentSuccessRouteProp = RouteProp<RootStackParamList, "PaymentSuccess">;
type PaymentSuccessNavigationProp = NavigationProp<RootStackParamList, "PaymentSuccess">;

const PaymentSuccess = () => {
  const route = useRoute<PaymentSuccessRouteProp>();
  const navigation = useNavigation<PaymentSuccessNavigationProp>();
  const { courseId } = route.params;

  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
      tension: 100,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* ✅ Animated checkmark */}
      <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
        <MaterialIcons name="check" size={120} color="#10B981" />
      </Animated.View>

      {/* 🎉 Success message */}
      <Text style={styles.title}>Payment Successful!</Text>
      <Text style={styles.subtitle}>
        Your payment has been processed successfully. You’re now enrolled in the course.
      </Text>
      {/* 🚀 Buttons */}
      <View style={styles.buttonGroup}>

        <TouchableOpacity
          style={[styles.button, styles.outlineButton]}
          onPress={() => navigation.navigate("Main")}
        >
          <Text style={[styles.buttonText, { color: colors.primary }]}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PaymentSuccess;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  iconContainer: {
    marginBottom: 20,
    backgroundColor: "#ECFDF5",
    padding: 20,
    borderRadius: 100,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 22,
  },
  image: {
    width: 220,
    height: 150,
    marginBottom: 40,
  },
  buttonGroup: {
    width: "100%",
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14,
  },
  outlineButton: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
