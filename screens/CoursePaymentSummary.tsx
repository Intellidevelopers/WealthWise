import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const CoursePaymentSummary = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-white px-6 pt-6 pb-8">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text className="text-3xl font-semibold text-gray-900 mb-6 mt-12" style={{ fontFamily: 'SemiBold' }}>
          Payment Summary
        </Text>

        {/* Course Info Card */}
        <View className="bg-gray-100 rounded-2xl p-5 mb-6">
          <Text className="text-sm text-gray-500 mb-1" style={{ fontFamily: 'Medium' }}>
            Course
          </Text>
          <Text className="text-xl text-purple-700 font-bold mb-3" style={{ fontFamily: 'SemiBold' }}>
            React Front To Back
          </Text>

          <View className="border-t border-gray-200 pt-3">
            <View className="flex-row justify-between mb-1">
              <Text className="text-gray-700" style={{ fontFamily: 'Medium' }}>Lessons</Text>
              <Text className="text-gray-700" style={{ fontFamily: 'Medium' }}>7</Text>
            </View>
            <View className="flex-row justify-between mb-1">
              <Text className="text-gray-700" style={{ fontFamily: 'Medium' }}>Duration</Text>
              <Text className="text-gray-700" style={{ fontFamily: 'Medium' }}>6h 30min</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-700" style={{ fontFamily: 'Medium' }}>Rating</Text>
              <View className="flex-row items-center gap-1">
                <Text className="text-gray-700" style={{ fontFamily: 'Medium' }}>4.9</Text>
                <Ionicons name="star" size={16} color="#FBBF24" />
              </View>
            </View>
          </View>
        </View>

        {/* Price Section */}
        <View className="mb-10">
          <Text className="text-lg text-gray-500 mb-1" style={{ fontFamily: 'Bold' }}>
            Price
          </Text>
          <Text className="text-2xl text-green-600 font-bold" style={{ fontFamily: 'Bold' }}>
            NGN5,000.00
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="bg-purple-600 rounded-2xl py-4 items-center shadow-md"
        activeOpacity={0.8}
      >
        <Text className="text-white text-lg" style={{ fontFamily: 'SemiBold' }}>
          Confirm Enrollment
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CoursePaymentSummary;
