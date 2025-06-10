import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const plans = [
  { label: '3 Month', price: 'NGN0,00', oldPrice: 'NGN0,60', discount: '1% OFF', popular: true },
  { label: '1 Year', price: 'NGN0,00', oldPrice: 'NGN0,00', discount: '1% OFF' },
  { label: '1 Month', price: 'NGN0,00', oldPrice: 'NGN0,00', discount: '1% OFF' },
  { label: '4 Weeks', price: 'NGN0,00', oldPrice: 'NGN0,00', discount: '1% OFF' },
];

const SubscriptionPlans = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-white pt-12 px-4">
      {/* Header */}
      <View className="flex-row justify-between items-center mt-8">
        <TouchableOpacity>
          <Feather name="arrow-left" size={22} color="black" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-black">WealthWise Plus Plans</Text>
        <View className="px-4" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Plans */}
        {plans.map((plan, index) => {
          const isActive = selectedIndex === index;
          return (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedIndex(index)}
              className={`rounded-xl mt-6 p-4 mb-4 border-2 ${
                isActive ? 'border-purple-600 bg-blue-50' : 'border-gray-200 bg-white'
              }`}
            >
              {plan.popular && (
                <View
                  className="bg-purple-600 px-4 py-2 absolute -top- left-"
                  style={{
                    borderTopLeftRadius: 8,
                    borderBottomRightRadius: 7,
                  }}
                >
                  <Text className="text-xs text-white font-semibold">Popular</Text>
                </View>
              )}
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-bold text-black">{plan.label}</Text>
                <View className="items-end">
                  <Text className="text-lg mb-4 font-bold text-black">{plan.price}</Text>
                  <Text className="text-xs text-gray-500">{plan.price} / mo</Text>
                </View>
              </View>
              <View className="flex-row gap-2 mt-1">
                <Text className="text-sm text-gray-400 line-through">{plan.oldPrice}</Text>
                <Text className="text-sm text-blue-600 font-bold">{plan.discount}</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Note */}
        <View className="mb-6">
          <Text className="text-xs text-gray-500 mb-1">
            • WealthWise subscription will let you access to some parts of premium features and content.
          </Text>
          <Text className="text-xs text-gray-500">
            • You can manage them on the Play Store or App Store. Read more about{' '}
            <Text className="text-blue-600 font-medium">term and condition</Text>
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity className="bg-purple-600 py-4 rounded-xl items-center mb-10" onPress={() => navigation.navigate('Main' as never)}>
          <Text className="text-white font-semibold text-base">Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SubscriptionPlans;
