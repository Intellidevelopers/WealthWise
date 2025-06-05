import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';

type HeaderProps = {
  title: string;
};

const HeaderComponent: React.FC<HeaderProps> = ({ title }) => {
  return (
    <View className="flex-row items-center pt-10 mt-6 w-full justify-between p-4 py-3 bg-white">
      <AntDesign name='arrowleft' size={22}/>
      <Text className="text-2xl text-center font-bold text-black">{title}</Text>
      <View className='px-2'/>
    </View>
  );
};

export default HeaderComponent;