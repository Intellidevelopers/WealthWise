// components/FeaturedCoursesSection.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import CourseCard from './CourseCard';

interface FeaturedCoursesSectionProps {
  courses: any[]; // Replace 'any' with your Course type if available
}

const FeaturedCoursesSection: React.FC<FeaturedCoursesSectionProps> = ({ courses }) => {
  return (
    <View className="mt-4 mb-4">
      <View className="flex-row justify-between items-center px-4">
        <Text className="text-lg font-semibold text-gray-800">Featured courses</Text>
        <TouchableOpacity>
          <Text className="text-lg font-bold text-purple-600">See All</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-sm text-gray-500 px-4 mt-1">
        Boost your global skills and career with WealthWise.
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-4 px-4 flex-1"
      >
        {courses.map((c, i) => (
          <CourseCard key={i} course={c} />
        ))}
      </ScrollView>
    </View>
  );
};

export default FeaturedCoursesSection;