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
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { fetchCourses } from '../api/auth.api';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // Make sure this points to your navigation types
import { useNavigation } from '@react-navigation/native';
import * as Localization from 'expo-localization';
import moment from 'moment';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Courses'>;


interface Course {
  _id: string;
  id?: string;
  title: string;
  description: string;
  duration: string;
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

const AllCourses = () => {
  const navigation = useNavigation<NavigationProp>();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currencyFormatter, setCurrencyFormatter] = useState<(amount: number) => string>();

  useEffect(() => {
    // Initialize currency formatter based on user's locale
    const initCurrencyFormatter = () => {
      const locale = Localization.locale;
      const currencyCode = Localization.currency || 'USD'; // Fallback to USD
      
      return (amount: number) => {
        return new Intl.NumberFormat(locale, {
          style: 'currency',
          currency: currencyCode,
        }).format(amount);
      };
    };

    setCurrencyFormatter(() => initCurrencyFormatter());
  }, []);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await fetchCourses();
        const normalized = data.map((course: any) => ({
          ...course,
          id: course._id,
        }));
        
        const sortedCourses = normalized.sort((a: Course, b: Course) => {
          return new Date(b.createdAt ?? '').getTime() - new Date(a.createdAt ?? '').getTime();
        });
        
        setCourses(sortedCourses);
      } catch (err) {
        console.error('Error fetching courses:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  const renderItem = ({ item }: { item: Course }) => (
    <TouchableOpacity
      className="bg-white rounded-xl w-full mb-4"
      onPress={() =>
  navigation.navigate('CourseDetails', {
    course: {
      ...item,
      id: item.id ?? item._id,
      price: item.price ?? 0,
      createdAt: item.createdAt ?? '',
      updatedAt: item.updatedAt ?? '',
      lessons: item.lessons
        ? item.lessons.map((lesson) => ({
            ...lesson,
            id: (lesson as any).id ?? lesson._id,
          }))
        : undefined,
    },
    courseId: item._id,
    isPaid: (item.price ?? 0) > 0, // or however you determine if the course is paid
  })
}

    >
      <View className="relative">
        <Image
          source={{ uri: item.thumbnail }}
          className="h-52 w-full"
          resizeMode="cover"
          style={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
        />
        <View className="absolute top-3 right-3 bg-white p-1 rounded-full shadow">
          <Text className="text-sm text-gray-500 mt-1 px-2">
            By: {item.instructor?.firstName ?? "Unknown"} {item.instructor?.lastName ?? ""}      
          </Text>
        </View>
      </View>

      <View className='flex-row items-center justify-between mt-3 px-2'>
        <Text
        className="mt-3 text-lg text-gray-800"
        numberOfLines={2}
        style={{ fontFamily: 'SemiBold' }}
      >
        {item.title}
      </Text>
      <Text
        className="mt-3 text-2xl text-gray-800"
        numberOfLines={2}
        style={{ fontFamily: 'SemiBold' }}
      >
        {currencyFormatter ? currencyFormatter(item.price ?? 0) : `$${item.price ?? 0}`}
      </Text>
      </View>

      


      <View className="flex-row items-center justify-between mt-2 p-2">
        <View className="flex-row items-center bg-purple-100 px-2 py-1 rounded-full">
          <Ionicons name="time-outline" size={16} color="#9ca3af" />
          <Text className="text-xs text-gray-500 ml-1">{item.duration}</Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="time" size={16} color="#fbbf24" />
          <Text className="text-xs text-gray-500 ml-1">{moment(item.createdAt).format('MMMM D, YYYY')}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-16">
      {/* Back Button */}
      <View className='mb-12 flex-row items-center'>
        <TouchableOpacity onPress={() => navigation.goBack()} className='w-12'>
        <AntDesign name="arrow-left" size={24} color="#000" />
      </TouchableOpacity>
      <Text className="text-2xl font-bold">Popular Courses</Text>
      </View>

      {/* Search Bar */}
      <View className="flex-row items-center bg-white px-3 h-14 rounded-xl mb-6">
        <TextInput
          placeholder="Search Course"
          placeholderTextColor="#aaa"
          className="flex-1 text-lg"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <Ionicons name="search" size={20} color="#6b7280" />
      </View>

      {/* Loader or Course List */}
      {loading ? (
        <ActivityIndicator size="large" color="#9333ea" />
      ) : (
        <FlatList
          data={filteredCourses}
          renderItem={renderItem}
          keyExtractor={(item) => item.id ?? item._id ?? ''}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
          <View className="mt-12 items-center justify-center">
            <Text className="text-gray-500 text-lg">No popular available</Text>
          </View>
        }
        />
      )}
    </View>
  );
};

export default AllCourses;
