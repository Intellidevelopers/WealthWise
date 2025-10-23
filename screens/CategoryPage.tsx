import { useRoute, useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { fetchCoursesByCategory } from '../api/auth.api';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CourseDetails'>;

type Course = {
  _id: string;
  id?: string;
  title: string;
  duration: string;
  price: number;
  thumbnail: string;
  createdAt?: string;
  updatedAt?: string;
  lessons?: Array<{
    id: string;
    _id: string;
    title: string;
    duration: string;
    videoUrl: string;
    watched?: boolean;
  }>;
  instructor: {
    _id: string;
    firstName: string;
    lastName: string;
   email: string;
  };
  description: string;
};

const CategoryPage = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<NavigationProp>();
  const { categoryId, categoryTitle } = route.params;

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await fetchCoursesByCategory(categoryId);
        setCourses(data);
      } catch (err) {
        console.error('Error fetching category courses:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, [categoryId]);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderItem = ({ item }: { item: Course }) => (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 flex-row items-center justify-between mb-4"
      onPress={() =>
  navigation.navigate('CourseDetails', {
    course: {
      ...item,
      id: item.id ?? item._id,
      createdAt: item.createdAt ?? '',
      updatedAt: item.updatedAt ?? '',
      lessons: item.lessons?.map((lesson) => ({
        ...lesson,
        id: lesson.id ?? lesson._id,
      })),
      description: item.description ?? '',
      instructor: {
  _id: item.instructor?._id ?? '',
  firstName: item.instructor?.firstName ?? 'N/A',
  lastName: item.instructor?.lastName ?? '',
  email: item.instructor?.email ?? '',
},

      thumbnail: item.thumbnail,
    },
    courseId: item._id ?? item.id,
    isPaid: item.price === 0 ? false : true,
  })
}

    >
      <View className="flex-1">
        <View
          className={`self-start px-2 py-0.5 rounded-full mb-2 ${
            item.price === 0 ? 'bg-green-100' : 'bg-red-100'
          }`}
        >
          <Text
            className={`text-xs font-semibold ${
              item.price === 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {item.price === 0 ? 'Free' : 'Pro'}
          </Text>
        </View>
        <Text className="text-lg font-bold text-gray-800">{item.title}</Text>
        <Text className="text-sm font-medium text-gray-500">
          Duration: {item.duration}
        </Text>
        <Text className="text-sm font-medium text-gray-500">
          Instructor: {item.instructor?.firstName ?? 'N/A'} {item.instructor?.lastName ?? ''}
        </Text>

      </View>
      <Image
        source={{ uri: item.thumbnail }}
        className="w-24 h-24 rounded-md ml-4"
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-16">
      <TouchableOpacity className="flex-row items-center mb-12 gap-2" onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={24} color="#000" />
      <Text className="text-2xl font-bold">{categoryTitle}</Text>
      </TouchableOpacity>

      {/* Search Bar */}
      <View className="flex-row items-center bg-white px-3 h-14 rounded-xl mb-6">
        <TextInput
          placeholder="Search Course"
          placeholderTextColor="#aaa"
          className="flex-1 text-lg"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <MaterialIcons name="search" size={20} color="#6b7280" />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#9333ea" />
      ) : (
        <FlatList
          data={filteredCourses}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="mt-12 items-center justify-center">
              <Text className="text-gray-500 text-lg">No courses available</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default CategoryPage;
