import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator } from 'react-native';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import HeaderComponent from '../../components/HeaderComponent';
import { getMyEnrolledCourses } from '../../api/auth.api';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CourseDetails'>;


interface Course {
  _id: string;
  id?: string;
  title: string;
  description: string;
  duration: string;
  rating?: number;
  price?: number;
  thumbnail: string;
  video?: string;
  category: {
    _id: string;
    title: string;
  };
  instructor: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  createdAt?: string;
  updatedAt?: string;
  lessons?: Array<{
    _id: string;
    title: string;
    duration: string;
    videoUrl: string;
    watched?: boolean;
  }>;
}

const MyCoursesScreen = () => {
  const [activeTab, setActiveTab] = useState<'Ongoing' | 'Completed'>('Ongoing');
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
    const navigation = useNavigation<NavigationProp>();
  

 const fetchCourses = async () => {
  try {
    setLoading(true);
    const data = await getMyEnrolledCourses();
    setCourses(Array.isArray(data?.courses) ? data.courses.filter(Boolean) : []);
  } catch (err) {
    console.error('Failed to fetch courses:', err);
    setCourses([]); // fallback empty array
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchCourses();
  }, []);

const filteredCourses = courses
  .filter(Boolean) // filter out any `null` values just in case
  .filter(course => {
    // Calculate progress as percentage of watched lessons
    const totalLessons = course.lessons?.length ?? 0;
    const watchedLessons = course.lessons?.filter(lesson => lesson.watched)?.length ?? 0;
    const progress = totalLessons > 0 ? (watchedLessons / totalLessons) * 100 : 0;
    return activeTab === 'Ongoing' ? progress < 100 : progress === 100;
  });


  return (
    <View className="flex-1 bg-white">
      <HeaderComponent title="Courses" />

      {/* Tabs */}
      <View className="flex-row justify-around border-b border-gray-200 mb-8 mt-6">
        {['Ongoing', 'Completed'].map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab as 'Ongoing' | 'Completed')}
            className={`pb-2 ${activeTab === tab ? 'border-b-2 border-blue-500' : ''}`}
          >
            <Text
              className={`text-lg ${
                activeTab === tab ? 'text-blue-500 font-semibold' : 'text-gray-400'
              } w-40 text-center`}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Course List */}
      {loading ? (
        <ActivityIndicator size="large" className="mt-10" color="blue" />
      ) : (
        <ScrollView className="px-4">
          {filteredCourses.length === 0 ? (
            <Text className="text-center text-gray-400 mt-10">No courses found</Text>
          ) : (
            filteredCourses.map(course => (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('CourseDetails', {
                    course: {
                      ...course,
                      instructor: course.instructor, // pass the full instructor object
                      id: course.id ?? course._id,
                      price: course.price ?? 0,
                      createdAt: course.createdAt ?? '',
                      updatedAt: course.updatedAt ?? '',
                      lessons: course.lessons
                        ? course.lessons.map((lesson) => ({
                            ...lesson,
                            id: (lesson as any).id ?? lesson._id,
                          }))
                        : undefined,
                    },
                    courseId: course.id ?? course._id,
                    isPaid: !!course.price && course.price > 0,
                  })
                }
                key={course._id}
                className="bg-gray-100 rounded-xl flex-row mb-4 p-3"
              >

                <Image
                  source={{ uri: course.thumbnail || 'https://via.placeholder.com/150' }}
                  className="w-24 h-28 rounded-lg"
                  resizeMode="cover"
                />
                <View className="flex-1 ml-3">
                  <Text className="font-semibold text-lg">{course.title}</Text>
                  <View className="flex-row flex-wrap gap-1 mt-1 items-center">
                    <AntDesign name="clockcircle" color={'gray'} />
                    <Text className="text-md text-gray-600">Duration: <Text className="text-md font-semibold text-gray-600">{course.duration}</Text></Text>
                  </View>
                  <Text className="text-md font-semibold text-gray-600 mt-1" numberOfLines={1}>About: <Text style={{fontWeight: '400'}} className='text-md text-gray-600 mt-1'>{course.description}</Text></Text>
                  <View className="mt-2 flex-row items-center gap-2">
                    <MaterialIcons name='money' size={22}/>
                    <Text className="text-lg font-bold">${course.price}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
};

export default MyCoursesScreen;
