import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import HeaderComponent from '../../components/HeaderComponent';

const ongoingCourses = [
  {
    id: 1,
    title: 'Hang out with friends',
    lesson: 'Lesson 1',
    students: 127,
    level: 'Advanced: 76',
    progress: 76,
    days: 23,
    image: require('../../assets/images/banner.png'),
  },
  {
    id: 2,
    title: 'Hang out with friends',
    lesson: 'Lesson 4',
    students: 15,
    level: 'Advanced: 43',
    progress: 15,
    days: 45,
    image: require('../../assets/images/banner.png'),
  },
  {
    id: 3,
    title: 'Hang out with friends',
    lesson: 'Lesson 4',
    students: 15,
    level: 'Advanced: 43',
    progress: 15,
    days: 45,
    image: require('../../assets/images/banner.png'),
  },
];

const completedCourses = [
  {
    id: 3,
    title: 'Friends Series',
    lesson: 'Lesson 4',
    students: 6,
    level: 'Advanced: 76',
    progress: 100,
    days: 56,
    image: require('../../assets/images/banner.png'),
  },
];

const MyCoursesScreen = () => {
  const [activeTab, setActiveTab] = useState<'Ongoing' | 'Completed'>('Ongoing');
  const courses = activeTab === 'Ongoing' ? ongoingCourses : completedCourses;

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <HeaderComponent title='Courses'/>

      {/* Tabs */}
      <View className="flex-row justify-around border-b border-gray-200 mb-8 mt-6">
        <TouchableOpacity
          onPress={() => setActiveTab('Ongoing')}
          className={`pb-2 ${activeTab === 'Ongoing' ? 'border-b-2       border-blue-500' : ''}`}
        >
          <Text className={activeTab === 'Ongoing' ? 'text-blue-500 text-lg font-semibold w-60 text-center' : 'text-gray-400 text-lg'}>
            Ongoing
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('Completed')}
          className={`pb-2 ${activeTab === 'Completed' ? 'border-b-2 border-blue-500' : ''}`}
        >
          <Text className={activeTab === 'Completed' ? 'text-blue-500 text-lg font-semibold w-60 text-center' : 'text-gray-400 text-lg'}>
            Completed
          </Text>
        </TouchableOpacity>
      </View>

      {/* Course List */}
      <ScrollView className="px-4">
        {courses.map((course) => (
          <View key={course.id} className="bg-gray-100 rounded-xl flex-row mb-4 p-3">
            <Image
              source={course.image}
              className="w-24 h-28 rounded-lg"
              resizeMode="cover"
            />
            <View className="flex-1 ml-3">
              <Text className="font-semibold text-xl">{course.title}</Text>
              <View className="flex-row flex-wrap gap-1 mt-1 items-center">
                <View className="flex-row items-center gap-1">
                  <AntDesign name='book'/>
                  <Text className="text-md  text-gray-600">{course.lesson}</Text>
                </View>
                <View className="flex-row items-center gap-1"></View>
                  <Ionicons name='people-outline'/>
                  <Text className="text-md font-semibold text-gray-600">{course.students} students</Text>
                </View>
              <Text className="text-md text-gray-600 mt-1">{course.level}</Text>

              {/* Progress */}
              <View className="w-full bg-gray-300 h-2 rounded-full mt-2 overflow-hidden">
                <View
                  className="bg-orange-400 h-2"
                  style={{ width: `${course.progress}%` }}
                />
              </View>
              <View className="flex-row justify-between mt-1">
                <Text className="text-sm text-gray-600">points: {course.progress} / 100</Text>
                <Text className="text- sm text-gray-600">days: {course.days}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default MyCoursesScreen;
