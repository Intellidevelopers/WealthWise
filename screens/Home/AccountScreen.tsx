// screens/AccountScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import HeaderComponent from '../../components/HeaderComponent';
import { colors } from '../../components/colors';
import { fetchUserProfile } from '../../api/auth.api';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  // Add other properties if needed
}

/** Helper for a single row item */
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
    {/* icon */}
    <View className="w-5">{icon}</View>

    {/* label */}
    <Text
      className={`flex-1 ml-3 ${
        highlight ? 'text-white font-medium' : danger ? 'text-red-500' : 'text-gray-900'
      }`}
    >
      {label}
    </Text>

    {/* value or chevron */}
    {value ? (
      <Text className="text-gray-500 mr-2">{value}</Text>
    ) : null}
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
  
    useEffect(() => {
      (async () => {
        try {
          const user = await fetchUserProfile();
          setProfile(user);
        } catch (err) {
          console.error('Failed to fetch user profile:', err);
        }
      })();
    }, []);
  
    if (!profile) return <Text className='justify-center text-center mt-12'>Loading profile...</Text>;
    
    
  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <HeaderComponent title='My Profile'/>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16 }}
      >
        {/* Avatar + Name */}
        <View className="items-center mb-6 bg-white" style={{ paddingVertical: 20 }}>
          <View className="relative">
            <Image
              source={require('../../assets/avatar.png')} // Replace with your avatar image
              className="w-24 h-24 rounded-full"
            />
            {/* edit icon */}
            <TouchableOpacity className="absolute -bottom-1 -right-1 bg-blue-600 p-1 rounded-full">
              <Feather name="edit-2" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text className="mt-3 text-2xl font-bold text-gray-900">
            {profile.firstName}{profile.lastName}
          </Text>
          <Text className="text-lg text-gray-500">{profile.email}</Text>
        </View>

        {/* Rows */}
        <Row
          icon={<Ionicons name="flag-outline" size={18} color="#4b5563" />}
          label="Country"
        />
        <Row
          icon={<Ionicons name="book-outline" size={18} color="#4b5563" />}
          label="Learning language"
          value="English"
        />
        <Row
          icon={<Ionicons name="notifications-outline" size={18} color="#4b5563" />}
          label="Notifications"
        />
        <Row
          icon={<Ionicons name="document-text-outline" size={18} color="#4b5563" />}
          label="Terms of Service"
        />
        <Row
          icon={<MaterialCommunityIcons name="shield-lock-outline" size={18} color="#4b5563" />}
          label="Privacy policy"
        />
        <Row
          icon={<Ionicons name="help-circle-outline" size={18} color="#4b5563" />}
          label="Help"
        />

        {/* Highlighted upsell */}
        <Row
          icon={<MaterialCommunityIcons name="crown-outline" size={18} color="#fff" />}
          label="Start WealthWise Plus Now!"
          highlight
          onPress={() => {}}
        />

        {/* Danger zone */}
        <Row
          icon={<Ionicons name="log-out-outline" size={18} color="#ef4444" />}
          label="Logout"
          danger
        />
        <Row
          icon={<Feather name="trash-2" size={18} color="#ef4444" />}
          label="Delete account"
          danger
        />

        {/* Tiny footer idea */}
        <Text className="text-center text-xs text-gray-500 mt-6">
          v1.0.0 • WealthWise LMS
        </Text>
      </ScrollView>
    </View>
  );
};

export default AccountScreen;
