import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  FlatList,
  Dimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { fetchCourses } from '../api/auth.api';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useNavigation } from '@react-navigation/native';
import * as Localization from 'expo-localization';
import { colors } from './colors';
import { AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';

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

const ITEM_WIDTH = 240;

const PopularCoursesSection: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NavigationProp>();
  const [currencyFormatter, setCurrencyFormatter] = useState<(amount: number) => string>();

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await fetchCourses();
        const sorted = data
          .sort((a: Course, b: Course) =>
            new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime()
          )
          .slice(0, 2);
        setCourses(sorted);
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      } finally {
        setLoading(false);
      }
    };

    const initCurrencyFormatter = () => {
      const locale = Localization.locale;
      const currencyCode = Localization.currency || 'USD';
      return (amount: number) =>
        new Intl.NumberFormat(locale, {
          style: 'currency',
          currency: currencyCode,
        }).format(amount);
    };

    loadCourses();
    setCurrencyFormatter(() => initCurrencyFormatter());
  }, []);

const CourseCard = ({ course }: { course: Course }) => {
  return (
    <TouchableOpacity
      style={{
        width: ITEM_WIDTH,
        backgroundColor: 'white',
        borderRadius: 12,
        marginRight: 16,
      }}
      onPress={() =>
        navigation.navigate('CourseDetails', {
          course: { 
            ...course, 
            id: course.id ?? course._id, 
            price: course.price ?? 0,
            createdAt: course.createdAt ?? '',
            updatedAt: course.updatedAt ?? '',
            lessons: course.lessons
              ? course.lessons.map(lesson => ({
                  ...lesson,
                  id: (lesson as any).id ?? lesson._id,
                }))
              : undefined,
          },
          courseId: course.id ?? course._id,
          isPaid: !!course.price && course.price > 0,
        })
      }
    >
      <View className="relative">
          <Image
            source={{ uri: course.thumbnail }}
            className="h-52 w-full"
            resizeMode="cover"
            style={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
          />
          <View className="absolute top-3 right-3 bg-white p-1 px-2 rounded-full shadow">
            <Text style={{ fontSize: 12, color: '#000', marginLeft: 4 }}>
              {course.instructor?.firstName}
            </Text>
          </View>
        </View>

      <View style={{ padding: 12 }}>
        <Text
          numberOfLines={2}
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#111',
            marginBottom: 4,
          }}
        >
          {course.title}
        </Text>

        <Text
          numberOfLines={1}
          style={{
            fontSize: 12,
            color: '#6b7280',
            marginBottom: 8,
          }}
        >
          {course.description}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3e8ff', padding: 4, borderRadius: 30, paddingHorizontal: 5 }}>
            <MaterialIcons name="timer" size={14} color="#9ca3af" />
            <Text style={{ fontSize: 12, color: '#6b7280', marginLeft: 4 }}>{course.duration}</Text>
          </View>
        </View>

        <Text style={{ fontSize: 16, fontWeight: '700', color: '#111' }}>
          {currencyFormatter ? currencyFormatter(course.price ?? 0) : `$${course.price ?? 0}`}
        </Text>
      </View>
    </TouchableOpacity>
  );
};


  return (
    <View className="mt-4 mb-4">
      <View className="flex-row justify-between items-center px-4">
        <Text className="text-lg font-semibold text-gray-800">Popular Courses</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Courses' as never)}>
          <Text className="text-lg font-bold text-purple-600">See All</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-sm text-gray-500 px-4 mt-1">
        Most popular courses taken by students.
      </Text>

      {loading ? (
        <ActivityIndicator size="small" color="#9333ea" style={{ marginTop: 20 }} />
      ) : courses.length === 0 ? (
        <Text className="text-gray-400 text-center mt-8 text-base font-medium">
          No popular courses available.
        </Text>
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item) => item._id}
          horizontal
          renderItem={({ item }) => <CourseCard course={item} />}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12 }}
        />
      )}
    </View>
  );
};

export default PopularCoursesSection;
