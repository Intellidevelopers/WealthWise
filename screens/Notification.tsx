import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "@expo/vector-icons/MaterialIcons";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { colors } from "../components/colors";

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

        const res = await axios.get(
          "https://wealthwiseedu.com/api/notifications",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const formatted: NotificationItem[] = res.data.map(
          (item: NotificationAPIItem) => ({
            id: item._id,
            title: item.title,
            description: item.message,
            time: new Date(item.createdAt).toLocaleString(),
            read: false,
            icon: item.isGlobal ? "campaign" : "notifications-active",
            color: item.isGlobal ? colors.primary : "#38A169",
            type: item.isGlobal ? "Admin" : "Instructor",
          })
        );

        setNotifications(formatted);
      } catch (err) {
        console.log("Error:", err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const filteredNotifications =
    activeTab === "All"
      ? notifications
      : notifications.filter((n) => n.type === activeTab);

  return (
    <View className="flex-1" style={{ backgroundColor: "#fff" }}>
      {/* HEADER */}
      <View className="bg-white pt-16 pb-4 px-4 border-b border-gray-200">
        <View className="flex-row items-center gap-2 mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={26} color="#1f2937" />
          </TouchableOpacity>

          <Text className="text-3xl font-bold text-gray-900">Notifications</Text>
        </View>

        {/* Tabs */}
        <View className="flex-row gap-2">
          {["All", "Admin", "Instructor"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full ${
                activeTab === tab ? "" : "bg-gray-100"
              }`}
              style={
                activeTab === tab
                  ? { backgroundColor: colors.primary }
                  : {}
              }
            >
              <Text
                className={`text-lg font-medium ${
                  activeTab === tab ? "text-white" : "text-gray-500"
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* BODY */}
      <ScrollView className="flex-1 px-4 pt-4">
        {/* Loading */}
        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} className="mt-10" />
        ) : filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              className={`bg-white rounded-xl p-4 mb-4 shadow-sm ${
                !notification.read ? "border-l-4 border-purple-500" : ""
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
                      <View className="w-2 h-2 bg-purple-500 rounded-full" />
                    )}
                  </View>

                  <Text className="text-gray-600 mt-1">
                    {notification.description}
                  </Text>

                  <View className="flex-row justify-between items-center mt-3">
                    <Text className="text-gray-400 text-xs">{notification.time}</Text>
                    <Icon name="more-vert" size={20} color="#9CA3AF" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
<View className="items-center" style={{ marginTop: 100 }}>
  <Image
    source={require("../assets/no-notif.png")} // adjust path!
    style={{ width: 200, height: 200, resizeMode: "contain" }}
  />

  <Text className="text-gray-500 text-xl mt-4">
    No notifications available
  </Text>
</View>

        )}
      </ScrollView>
    </View>
  );
};

export default Notification;
