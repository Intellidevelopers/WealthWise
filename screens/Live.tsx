import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Alert } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { RouteProp, useRoute } from "@react-navigation/native";
import { getLiveSession } from "../api/auth.api"; // ✅ imported API function

type LiveRouteParams = {
  Live: {
    streamKey: string;
  };
};

interface Instructor {
  firstName: string;
  lastName: string;
  profilePhoto?: string;
}

interface LiveSession {
  _id: string;
  title: string;
  description?: string;
  meetingLink: string;
  instructor?: Instructor;
  viewers?: number;
  thumbnail?: string;
  isActive?: boolean;
}

const Live = () => {
  const route = useRoute<RouteProp<LiveRouteParams, "Live">>();
  const { streamKey } = route.params;

  const [session, setSession] = useState<LiveSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLiveSession = async () => {
      try {
        const data = await getLiveSession(streamKey); // ✅ using apiClient-based function
        setSession(data);
      } catch (err: any) {
        console.error("❌ Error fetching live session:", err.message);
        Alert.alert("Error", "Unable to load live stream. It may have ended.");
      } finally {
        setLoading(false);
      }
    };

    fetchLiveSession();
  }, [streamKey]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#9333ea" />
        <Text style={styles.loadingText}>Loading Live Session...</Text>
      </View>
    );
  }

  if (!session) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Live session ended or not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Video
  source={{ uri: session.meetingLink }}
  shouldPlay
  useNativeControls
  resizeMode={ResizeMode.CONTAIN}
  style={styles.video}
  onLoadStart={() => console.log("🎥 Loading stream...")}
  onError={(e) => {
    console.error("⚠️ Stream error:", e);
    Alert.alert(
      "Stream Not Live",
      "This session is currently not broadcasting. Please wait for the instructor to start streaming."
    );
  }}
/>

      <Text style={styles.title}>{session.title}</Text>
      <Text style={styles.instructor}>
        by {session.instructor?.firstName} {session.instructor?.lastName}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  video: { width: "100%", height: 300, backgroundColor: "#000" },
  title: { fontSize: 18, fontWeight: "bold", color: "#fff", padding: 16 },
  instructor: { fontSize: 14, color: "#ccc", paddingHorizontal: 16 },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: { marginTop: 10, fontSize: 16, color: "#333" },
  errorText: { color: "#555", fontSize: 16 },
});

export default Live;
