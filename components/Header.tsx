// components/Header.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

interface HeaderProps {
  userName: string;
}

const Header: React.FC<HeaderProps> = ({ userName }) => {
  return (
    <View className="flex-row justify-between items-center px-4 pt-10 mt-10 mb-4">
      <View>
        <Text className="text-2xl text-black" style={{fontFamily: 'SemiBold'}}>Hi, <Text className="font-bold text-black text-2xl">{userName}</Text></Text>
        <Text className="text-md text-gray-500" style={{fontFamily: 'Regular'}}>Let's start learning!</Text>
      </View>
      <TouchableOpacity className="p-4 bg-white rounded-full bg-white">
        <Ionicons name="notifications-outline" size={22} color="#6b7280" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;