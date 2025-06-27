// components/PopularCoursesSection.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const courses = [
  {
    title: 'Javascript Mastery for Beginners',
    duration: '8h 30min',
    rating: 4.8,
    image: require('../assets/coding.webp'),
  },
  {
    title: 'Forex Trading Crash Course',
    duration: '6h 30min',
    rating: 4.9,
    image: require('../assets/forex.png'),
  },
];

const FeaturedCoursesSection: React.FC = () => {
  const navigation = useNavigation();

  const CourseCard = ({ course }: { course: typeof courses[0] }) => (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 w-60 mr-4"
      onPress={() => navigation.navigate('CourseDetails' as never)}
    >
      <View className="relative">
        <Image
          source={course.image}
          className="h-52 w-full rounded-xl"
          resizeMode="cover"
        />
        <TouchableOpacity className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
          <Ionicons name="heart-outline" size={20} color="#9333ea" />
        </TouchableOpacity>
      </View>
      <Text
        className="mt-3 text-lg text-gray-800"
        numberOfLines={2}
        style={{ fontFamily: 'SemiBold' }}
      >
        {course.title}
      </Text>
      <View className="flex-row items-center justify-between mt-2">
        <View className="flex-row items-center bg-purple-100 px-2 py-1 rounded-full">
          <Ionicons name="time-outline" size={16} color="#9ca3af" />
          <Text className="text-xs text-gray-500 ml-1">{course.duration}</Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="star" size={16} color="#fbbf24" />
          <Text className="text-xs text-gray-500 ml-1">{course.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="mt-4 mb-4">
      <View className="flex-row justify-between items-center px-4">
        <Text className="text-lg font-semibold text-gray-800">Popular Courses</Text>
        <TouchableOpacity>
          <Text className="text-lg font-bold text-purple-600">See All</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-sm text-gray-500 px-4 mt-1">
        Most popular courses taken by students.
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-4 px-4 flex-1"
      >
        {courses.map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </ScrollView>
    </View>
  );
};

export default FeaturedCoursesSection;
