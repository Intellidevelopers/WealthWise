import React, { useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../components/colors";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../types";

type PaymentFailedRouteProp = RouteProp<RootStackParamList, "PaymentFailed">;
type PaymentFailedNavigationProp = NavigationProp<RootStackParamList, "PaymentFailed">;

const PaymentFailed = () => {
  const route = useRoute<PaymentFailedRouteProp>();
  const navigation = useNavigation<PaymentFailedNavigationProp>();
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
      {/* ❌ Animated error icon */}
      <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
        <MaterialIcons name="error-outline" size={120} color="#EF4444" />
      </Animated.View>

      {/* 😞 Failure message */}
      <Text style={styles.title}>Payment Failed</Text>
      <Text style={styles.subtitle}>
        Unfortunately, your payment could not be completed. Please try again or contact support if the issue persists.
      </Text>

      {/* 🚀 Buttons */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Try Again</Text>
        </TouchableOpacity>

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

export default PaymentFailed;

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
    backgroundColor: "#FEF2F2",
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
