import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
// import CircularProgress from './CircularProgress';
import { useNavigation } from '@react-navigation/native';

const ActionButtons = () => {
  const navigation = useNavigation();
  return (
    <View className="mx-4 mt-6 mb-2 bg-white rounded-2xl p-5 py-6">
      <Text className="text-3xl text-black" style={{ fontFamily: 'SemiBold' }}>
        How many hours you studied this week
      </Text>

      <View className="flex-row justify-between items-center mt-4">
        <TouchableOpacity className="bg-purple-600 w-[50%] rounded-lg py-4 mr-4 items-center" onPress={() => navigation.navigate('AllCategories' as never)}>
          <Text className="text-white font-medium">Let's start</Text>
        </TouchableOpacity>

        {/* Circular Progress */}
        {/* <CircularProgress size={120} strokeWidth={10} /> */}

      </View>
    </View>
  );
};

export default ActionButtons;
