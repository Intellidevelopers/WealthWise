import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Alert,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { MaterialIcons, Ionicons, MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import { getUserPersonalization } from "../api/auth.api"; // ✅ ensure this function exists

const PersonalizationScreen = () => {
  const [personalization, setPersonalization] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();

  // 🔹 Fetch personalization
  const loadPersonalization = async () => {
    try {
      setLoading(true);
      const data = await getUserPersonalization();
      setPersonalization(data);
    } catch (err) {
      console.error("Error fetching personalization:", err);
      Alert.alert("Error", "Unable to load personalization data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // 🔹 Refetch when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadPersonalization();
    }, [])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadPersonalization();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#9333ea" />
        <Text className="text-gray-500 mt-3">Loading personalization...</Text>
      </View>
    );
  }

  if (!personalization) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <MaterialIcons name="error-outline" size={40} color="#aaa" />
        <Text className="text-gray-500 mt-3">No personalization data found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-white px-5 pt-14"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#9333ea"]} />
      }
    >
        <TouchableOpacity className="flex-row items-center mb-6 pt-4 gap-2" onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="#333" />
            <Text className="text-2xl font-bold text-gray-900">My Personalization</Text>
        </TouchableOpacity>

      {/* 🎯 Education */}
      <View className="mb-6">
        <Text className="text-lg font-semibold text-gray-700 mb-2">Education</Text>
        <View className="bg-gray-100 rounded-2xl p-4">
          <Text className="text-gray-800">{personalization.education || "Not provided"}</Text>
        </View>
      </View>

      {/* 🎯 Goal */}
      <View className="mb-6">
        <Text className="text-lg font-semibold text-gray-700 mb-2">Goal</Text>
        <View className="bg-gray-100 rounded-2xl p-4">
          <Text className="text-gray-800">{personalization.goal || "Not provided"}</Text>
        </View>
      </View>

     {/* 🎯 Interests */}
<View className="mb-6">
  <Text className="text-lg font-semibold text-gray-700 mb-2">Interests</Text>
  <View className="flex-row flex-wrap gap-2">
    {personalization.interests ? (
      Array.isArray(personalization.interests)
        ? personalization.interests.map((interest: string, index: number) => (
            <View
              key={`interest-${index}`}
              className="bg-purple-100 px-4 py-2 rounded-full"
            >
              <Text className="text-purple-700 font-medium">{interest}</Text>
            </View>
          ))
        : (
            <View className="bg-purple-100 px-4 py-2 rounded-full">
              <Text className="text-purple-700 font-medium">
                {personalization.interests}
              </Text>
            </View>
          )
    ) : (
      <Text className="text-gray-500">No interests added.</Text>
    )}
  </View>
</View>

{/* 🎯 Skills */}
<View className="mb-6">
  <Text className="text-lg font-semibold text-gray-700 mb-2">Skills</Text>
  <View className="flex-row flex-wrap gap-2">
    {personalization.skills ? (
      Array.isArray(personalization.skills)
        ? personalization.skills.map((skill: string, index: number) => (
            <View
              key={`skill-${index}`}
              className="bg-green-100 px-4 py-2 rounded-full"
            >
              <Text className="text-green-700 font-medium">{skill}</Text>
            </View>
          ))
        : (
            <View className="bg-green-100 px-4 py-2 rounded-full">
              <Text className="text-green-700 font-medium">
                {personalization.skills}
              </Text>
            </View>
          )
    ) : (
      <Text className="text-gray-500">No skills added.</Text>
    )}
  </View>
</View>


      <View className="mt-10 mb-20 items-center">
        <Octicons name="sparkles-fill" size={28} color="#9333ea" />
        <Text className="text-gray-400 mt-2 text-sm">Your learning journey is personalized for you ✨</Text>
      </View>
    </ScrollView>
  );
};

export default PersonalizationScreen;
