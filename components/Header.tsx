// components/Header.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { fetchUserProfile } from '../api/auth.api';
import { EvilIcons, Feather } from '@expo/vector-icons';

interface UserProfile {
  firstName: string;
  // Add other properties if needed
}

const Header = () => {
  const navigation = useNavigation();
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

  if (!profile) return <Text>Loading profile...</Text>;
  
  return (
    <SafeAreaView className="flex-row justify-between items-center p-4">
      <View>
        <Text className="text-2xl text-black" style={{fontFamily: 'SemiBold', color: '#666',}}>Hi, <Text className="font-bold text-black text-2xl">{profile.firstName}</Text></Text>
        <Text className="text-md text-gray-500" style={{fontFamily: 'Regular'}}>Let's start learning!</Text>
      </View>
      <TouchableOpacity className="p-4 bg-white rounded-full bg-white" onPress={() => navigation.navigate('Notification' as never)}>
        <Feather name="bell" size={22} color="#6b7280" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Header;