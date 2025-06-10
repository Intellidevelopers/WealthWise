import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import Feather from '@expo/vector-icons/Feather';
import { MaterialIcons, Ionicons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { colors } from '../components/colors';
import { useNavigation } from '@react-navigation/native';

const SubscriptionCover = () => {
  const navigation = useNavigation();
  return (
    <View className="flex-1 bg-white px-4">
      {/* Header */}
      <View className="flex-row items-center justify-between mt-12 pt-4 mb-4">
        <TouchableOpacity>
          <Feather name="x" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-black">Get WealthWise Plus</Text>
        <View className="w-6" />
      </View>

      {/* Illustration */}
      <View className="items-center mb-4" style={{top: -70}}>
        <Image
          source={require('../assets/images/plus.png')}
          resizeMode="contain"
          style={{width: 320}}
        />
      </View>

      {/* Feature Title */}
      <View className="flex-row justify-center items-center mb-2" style={{top: -160}}>
        <View className="bg-orange-400 px-2 py-1 rounded-md mr-2 flex-row items-center gap-2">
          <FontAwesome5 name='crown' color='#fff' size={16}/>
          <Text className="text-2xl text-white font-bold">PLUS</Text>
        </View>
        <Text className="text-2xl font-bold text-gray-800">Features</Text>
      </View>

      {/* Features List */}
      <View className="space-y-3 mb-6 px-2" style={{top: -150}}>
        <View className="flex-row items-center gap-2 mb-4">
          <MaterialIcons name="block" size={18} color="#FF6A00" />
          <Text className="text-lg text-black">No ads</Text>
        </View>
        <View className="flex-row items-center gap-2 mb-4">
          <Ionicons name="play-circle-outline" size={18} color="#FF6A00" />
          <Text className="text-lg text-black">Access to <Text className="font-bold">unlimited video lessons</Text></Text>
        </View>
        <View className="flex-row items-center gap-2 mb-4">
          <FontAwesome5 name="star" size={16} color="#FF6A00" />
          <Text className="text-lg text-black">Access to <Text className="font-bold">premium courses!</Text></Text>
        </View>
        <View className="flex-row items-center gap-2 mb-4">
          <Ionicons name="pricetag" size={18} color="#FF6A00" />
          <Text className="text-lg text-black">50% off for third party courses</Text>
        </View>
      </View>

      {/* Subscription Offer */}
      <View style={{top: -160}}>
        <TouchableOpacity className="bg-blue-600 p-5 rounded-xl flex-row justify-between items-center mb-4">
        <View>
          <Text className="text-white font-semibold text-lg">1 Month</Text>
          <Text className="text-white text-sm line-through">€0.60</Text>
        </View>
        <View className="items-end">
          <Text className="text-white font-bold text-lg">€0.00</Text>
          <Text className="text-white text-sm">€0.00 / mo</Text>
        </View>
      </TouchableOpacity>

      {/* All Plans Button */}
      <TouchableOpacity className="border p-4 rounded-lg items-center" style={{borderColor: 'blue'}} onPress={() => navigation.navigate('SubscriptionPlans' as never)}>
        <Text className="text-blue-600 font-semibold">View All Plans</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};

export default SubscriptionCover;
