import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HeaderComponent from '../../components/HeaderComponent';
import { fetchUserProfile } from '../../api/auth.api';
import { colors } from '../../components/colors';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
}

const Row = ({
  icon,
  label,
  value,
  onPress,
  danger = false,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  highlight?: boolean;
}) => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onPress}
    className={`flex-row items-center px-4 py-6 ${
      highlight ? 'bg-purple-600' : 'bg-white'
    } ${danger ? '' : 'border-b border-gray-200'}`}
  >
    <View className="w-5">{icon}</View>
    <Text
      className={`flex-1 ml-3 ${
        highlight
          ? 'text-white font-medium'
          : danger
          ? 'text-red-500'
          : 'text-gray-900'
      }`}
    >
      {label}
    </Text>
    {value && <Text className="text-gray-500 mr-2">{value}</Text>}
    {!highlight && (
      <Ionicons
        name="chevron-forward"
        size={18}
        color={highlight ? '#fff' : colors.primary}
      />
    )}
  </TouchableOpacity>
);

const AccountScreen = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      const loadProfile = async () => {
        try {
          const user = await fetchUserProfile();
          console.log('Fetched Profile:', user);
          setProfile({
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            email: user.email || '',
            avatar: user.avatar || '',
          });
        } catch (err) {
          console.error('Failed to fetch user profile:', err);
          Alert.alert('Error', 'Could not load profile data');
        }
      };
      loadProfile();
    }, [])
  );

const confirmLogout = () => {
  Alert.alert(
    'Logout',
    'Are you sure you want to log out?',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: async () => {
          try {
            await AsyncStorage.removeItem('token');
            navigation.navigate('Login' as never);
          } catch (err) {
            console.error('Logout failed:', err);
            Alert.alert('Error', 'Failed to log out. Please try again.');
          }
        },
        style: 'destructive',
      },
    ],
    { cancelable: true }
  );
};


  if (!profile) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <HeaderComponent title="My Profile" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 16 }}>
        {/* Avatar + Name + Email */}
        <View className="items-center mb-6 bg-white" style={{ paddingVertical: 20 }}>
          <View className="relative">
            {profile.avatar ? (
              <Image
                source={{ uri: profile.avatar }}
                className="w-24 h-24 rounded-full"
                resizeMode="cover"
              />
            ) : (
              <View className="w-24 h-24 rounded-full bg-gray-300 justify-center items-center">
                <Text className="text-xl text-black font-bold">
                  {profile.firstName?.[0]}
                  {profile.lastName?.[0]}
                </Text>
              </View>
            )}
            <TouchableOpacity
              onPress={() => navigation.navigate('UpdateProfile' as never)}
              className="absolute -bottom-1 -right-1 bg-blue-600 p-2 rounded-full"
            >
              <Feather name="edit-2" size={14} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text className="mt-3 text-2xl font-bold text-gray-800">
            {profile.firstName} {profile.lastName}
          </Text>
          <Text className="text-sm text-gray-500">{profile.email}</Text>
        </View>

        {/* Settings Rows */}
        <Row icon={<Ionicons name="flag-outline" size={18} color="#4b5563" />} label="Country" />
        <Row icon={<Ionicons name="book-outline" size={18} color="#4b5563" />} label="Learning Language" value="English" />
        <Row icon={<Ionicons name="notifications-outline" size={18} color="#4b5563" />} label="Notifications" />
        <Row icon={<Ionicons name="document-text-outline" size={18} color="#4b5563" />} label="Terms of Service" />
        <Row icon={<MaterialCommunityIcons name="shield-lock-outline" size={18} color="#4b5563" />} label="Privacy Policy" />
        <Row icon={<Ionicons name="help-circle-outline" size={18} color="#4b5563" />} label="Help" />

        {/* Highlight Row */}
        <Row
          icon={<MaterialCommunityIcons name="crown-outline" size={18} color="#fff" />}
          label="Start WealthWise Plus Now!"
          highlight
          onPress={() => {}}
        />

        {/* Logout and Delete */}
        <Row
          icon={<Ionicons name="log-out-outline" size={18} color="#ef4444" />}
          label="Logout"
          danger
          onPress={confirmLogout}
        />

        <Row
          icon={<Feather name="trash-2" size={18} color="#ef4444" />}
          label="Delete Account"
          danger
        />

        <Text className="text-center text-xs text-gray-500 mt-6">
          v1.0.0 • WealthWise LMS
        </Text>
      </ScrollView>
    </View>
  );
};

export default AccountScreen;
