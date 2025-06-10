import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from '@expo/vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

type MaterialIconName = keyof typeof Icon.glyphMap;

type NotificationItem = {
  id: string;
  title: string;
  course: string;
  description: string;
  time: string;
  read: boolean;
  icon: MaterialIconName;
  color: string;
};

const Notification = () => {
  // Flags to control visibility of each tab
  const showCourses = true;
  const showMessages = true;
  const showUpdate = false;
  const showPayments = true;
  const [activeTab, setActiveTab] = React.useState('Courses');


  // Notification data
  const notifications: NotificationItem[] = [
    {
      id: '1',
      title: 'New Assignment Posted',
      course: 'Mathematics 101',
      description: 'Chapter 5: Calculus exercises due next Monday',
      time: '2 hours ago',
      read: false,
      icon: 'assignment',
      color: '#4CAF50'
    },
    {
      id: '2',
      title: 'Grade Updated',
      course: 'Computer Science',
      description: 'Your midterm exam has been graded',
      time: '5 hours ago',
      read: true,
      icon: 'grading',
      color: '#2196F3'
    },
    {
      id: '3',
      title: 'Lecture Reminder',
      course: 'Physics 202',
      description: 'Tomorrow\'s class moved to Lecture Hall B',
      time: '1 day ago',
      read: true,
      icon: 'notifications',
      color: '#FF9800'
    },
    {
      id: '4',
      title: 'Discussion Post',
      course: 'Literature',
      description: 'You have 3 new replies in the Shakespeare discussion',
      time: '2 days ago',
      read: false,
      icon: 'forum',
      color: '#9C27B0'
    },
    {
      id: '5',
      title: 'Course Material Update',
      course: 'History 101',
      description: 'New reading materials added for World War II module',
      time: '3 days ago',
      read: true,
      icon: 'book',
      color: '#795548'
    },
  ];

  const filteredNotifications = notifications.filter(notification => {
  if (activeTab === 'Courses') return true;
  if (activeTab === 'Messages') return notification.icon === 'forum';
  if (activeTab === 'Update') return ['grading', 'book'].includes(notification.icon);
  if (activeTab === 'Payments') return false; // or check for 'payment'-related icon
  return false;
});


  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white pt-16 pb-4 px-4 shadow-sm">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-3xl font-bold text-gray-900">Notifications</Text>
          <TouchableOpacity>
            <Icon name="settings" size={26} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Tabs with conditional rendering */}
        <View className="flex-row border-b border-gray-200">
            {['Courses', 'Update', 'Messages', 'Payments'].map(tab => (
                <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`pb-3 px-4 ${
                    activeTab === tab ? 'border-b-2 border-purple-600' : ''
                }`}
                >
                <Text
                    className={`text-lg font-medium ${
                    activeTab === tab ? 'text-purple-500' : 'text-gray-500'
                    }`}
                >
                    {tab}
                </Text>
                </TouchableOpacity>
            ))}
            </View>

      </View>

      {/* Notification List */}
      <ScrollView className="flex-1 px-4 pt-4">
  {filteredNotifications.length > 0 ? (
    filteredNotifications.map((notification) => (
      <TouchableOpacity 
        key={notification.id}
        className={`bg-white rounded-xl p-4 mb-4 shadow-sm ${
          !notification.read ? 'border-l-4 border-blue-500' : ''
        }`}
      >
        <View className="flex-row">
          <View 
            className="w-12 h-12 rounded-xl items-center justify-center mr-4"
            style={{ backgroundColor: `${notification.color}20` }}
          >
            <Icon 
              name={notification.icon} 
              size={24} 
              color={notification.color} 
            />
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
            <Text className="text-sm text-gray-500 mt-1">
              {notification.course}
            </Text>
            <Text className="text-gray-700 mt-2">
              {notification.description}
            </Text>
            <View className="flex-row justify-between items-center mt-3">
              <Text className="text-gray-400 text-xs">
                {notification.time}
              </Text>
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
      <Text className="text-gray-400 text-2xl justify-center text-center font-semibold">No notifications available</Text>
    </View>
  )}
</ScrollView>


    </View>
  );
};

const styles = StyleSheet.create({
  notificationContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
});

export default Notification;
