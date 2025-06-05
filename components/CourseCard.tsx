// components/CourseCard.tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from './colors';
import { useNavigation } from '@react-navigation/native';

interface Course {
  image: ImageSourcePropType;
  title: string;
  duration: string;
  rating: number;
}

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity className="bg-white rounded-xl p-4 w-60 mr-4" onPress={() => navigation.navigate('CourseDetails' as never)}>
      <View className="relative">
        <Image
          source={course.image}
          className="h-52 w-full rounded-xl"
          resizeMode="cover"
        />
        <TouchableOpacity className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
          <Ionicons name="heart-outline" size={20} color={colors.primary} />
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
        <View className="flex-row items-center bg-purple-100 px-1 rounded-full py-1">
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
};

export default CourseCard;