import React, { useState, useLayoutEffect } from "react";
import { View, ActivityIndicator, StyleSheet, Text, TouchableOpacity, Linking } from "react-native";
import { WebView } from "react-native-webview";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../types";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../components/colors";

type PaymentRouteProp = RouteProp<RootStackParamList, "PaymentScreen">;
type PaymentNavigationProp = NavigationProp<RootStackParamList, "PaymentScreen">;

const PaymentScreen = () => {
  const route = useRoute<PaymentRouteProp>();
  const navigation = useNavigation<PaymentNavigationProp>();
  const { paymentUrl, courseId, title } = route.params;
  const [loading, setLoading] = useState(true);

  // 🧭 Set header title dynamically
  useLayoutEffect(() => {
    navigation.setOptions({
      title: title || "Course Payment",
      headerTitleAlign: "center",
      headerTintColor: colors.primary,
    });
  }, [navigation, title]);

  const handleNavigationChange = (event: any) => {
    if (event.url.includes("payment-success")) {
      navigation.navigate("Main");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {loading && (
        <ActivityIndicator
          style={styles.loader}
          size="large"
          color={colors.primary}
        />
      )}
      <WebView
        source={{ uri: paymentUrl }}
        startInLoadingState
        onLoadEnd={() => setLoading(false)}
        onNavigationStateChange={handleNavigationChange}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        originWhitelist={["*"]}
        setSupportMultipleWindows={false}
        scalesPageToFit
        userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loader: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -20,
    marginTop: -20,
    zIndex: 10,
  },
});

export default PaymentScreen;
