import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "@expo/vector-icons/MaterialIcons";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";

type MaterialIconName = keyof typeof Icon.glyphMap;

interface NotificationAPIItem {
  _id: string;
  title: string;
  message: string;
  createdAt: string;
  sender: string;
  isGlobal: boolean;
}

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: MaterialIconName;
  color: string;
  type: "Admin" | "Instructor";
}

const Notification = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const navigation = useNavigation();

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        const userData = await AsyncStorage.getItem("user");
        const user = userData ? JSON.parse(userData) : null;

        if (!token) {
          console.log("⚠️ No token found in storage");
          setLoading(false);
          return;
        }

        console.log("📦 Token loaded:", token.slice(0, 15) + "...");

        const res = await axios.get(
          "https://wealthwise-api-k2g8.onrender.com/api/notifications",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const formatted: NotificationItem[] = res.data.map(
          (item: NotificationAPIItem) => ({
            id: item._id,
            title: item.title,
            description: item.message,
            time: new Date(item.createdAt).toLocaleString(),
            read: false,
            icon: item.isGlobal ? "campaign" : "notifications-active",
            color: item.isGlobal ? "#4C51BF" : "#38A169",
            type: item.isGlobal ? "Admin" : "Instructor",
          })
        );

        setNotifications(formatted);
      } catch (err: any) {
        console.error(
          "❌ Error fetching notifications:",
          err.response?.data || err.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "All") return true;
    return n.type === activeTab;
  });

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white pt-16 pb-4 px-4 shadow-sm">
        <View className="flex-row items-center gap-2 mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text className="text-3xl font-bold text-gray-900">Notifications</Text>
        </View>

        {/* Tabs */}
        <View className="flex-row border-b border-gray-200">
          {["All", "Admin", "Instructor"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`pb-3 px-4 ${
                activeTab === tab ? "border-b-2 border-purple-600" : ""
              }`}
            >
              <Text
                className={`text-lg font-medium ${
                  activeTab === tab ? "text-purple-500" : "text-gray-500"
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Body */}
      <ScrollView className="flex-1 px-4 pt-4">
        {loading ? (
          <ActivityIndicator size="large" color="#9333ea" className="mt-10" />
        ) : filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              className={`bg-white rounded-xl p-4 mb-4 shadow-sm ${
                !notification.read ? "border-l-4 border-blue-500" : ""
              }`}
            >
              <View className="flex-row">
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                  style={{ backgroundColor: `${notification.color}20` }}
                >
                  <Icon name={notification.icon} size={24} color={notification.color} />
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between">
                    <Text className="font-bold text-gray-900 text-base">
                      {notification.title}
                    </Text>
                    {!notification.read && (
                      <View className="w-2 h-2 rounded-full bg-blue-500" />
                    )}
                  </View>
                  <Text className="text-gray-700 mt-1">
                    {notification.description}
                  </Text>
                  <View className="flex-row justify-between items-center mt-3">
                    <Text className="text-gray-400 text-xs">{notification.time}</Text>
                    <TouchableOpacity>
                      <Icon name="more-vert" size={20} color="#9CA3AF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View className="mt-10 items-center flex-1 justify-center">
            <Text className="text-gray-400 text-xl justify-center text-center">
              No notifications available
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  notificationContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
});

export default Notification;
