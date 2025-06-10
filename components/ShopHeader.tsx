// components/Header.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';


const ShopHeader = () => {
  const navigation = useNavigation();
  return (
    <View className="flex-row justify-between items-center p-4 mt-12">
      <TouchableOpacity className="p-4 bg-white rounded-full bg-white" onPress={() => navigation.navigate('' as never)}>
        <Ionicons name="menu" size={22} color="#6b7280" />
      </TouchableOpacity>
      <View className='flex-row items-center' style={{gap: 20}}>
        <TouchableOpacity className="p-4 bg-white rounded-full bg-white" onPress={() => navigation.navigate('Notification' as never)}>
        <Ionicons name="search" size={22} color="#6b7280" />
      </TouchableOpacity>
      <TouchableOpacity className="p-4 bg-white rounded-full bg-white" onPress={() => navigation.navigate('Notification' as never)}>
        <Ionicons name="cart" size={22} color="#6b7280" />
      </TouchableOpacity>
      </View>
    </View>
  );
};

export default ShopHeader;