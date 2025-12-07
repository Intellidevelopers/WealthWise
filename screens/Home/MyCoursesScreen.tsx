import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import HeaderComponent from '../../components/HeaderComponent';
import { getMyEnrolledCourses } from '../../api/auth.api';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import * as Localization from 'expo-localization';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CourseDetails'>;

interface Lesson {
  _id: string;
  id?: string;
  title: string;
  duration: string;
  videoUrl: string;
  watched?: boolean;
}

interface Instructor {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface Course {
  _id: string;
  id?: string;
  title: string;
  description: string;
  duration: string;
  price?: number;
  thumbnail: string;
  lessons?: Lesson[];
  instructor?: Instructor;
  createdAt?: string;
  updatedAt?: string;
}

// Map locale to currency
const getCurrencyByLocale = (locale: string) => {
  const map: { [key: string]: string } = {
    'en-US': 'USD',
    'en-GB': 'GBP',
    'de-DE': 'EUR',
    'fr-FR': 'EUR',
    'es-ES': 'EUR',
    'en-NG': 'NGN',
    'en-KE': 'KES',
    'en-IN': 'INR',
    'en-AU': 'AUD',
    'ja-JP': 'JPY',
  };
  return map[locale] || 'NGN';
};

const MyCoursesScreen = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'Ongoing' | 'Completed'>('Ongoing');
  const [userCurrency, setUserCurrency] = useState('NGN');
  const [currencyFormatter, setCurrencyFormatter] = useState<(amount: number) => string>(
    (a) => `${a}`
  );
  const navigation = useNavigation<NavigationProp>();

  // Fetch courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await getMyEnrolledCourses();
      setCourses(Array.isArray(data?.courses) ? data.courses.filter(Boolean) : []);
    } catch (err) {
      console.error('Failed to fetch courses:', err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  // Init on mount
  useEffect(() => {
    fetchCourses();

    const locale = Localization.getLocales()[0]?.languageTag || 'en-NG';
    const currency = getCurrencyByLocale(locale);
    setUserCurrency(currency);

    setCurrencyFormatter(() => (amount: number) => {
      try {
        return new Intl.NumberFormat(locale, {
          style: 'currency',
          currency,
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        }).format(amount);
      } catch {
        return `${currency} ${amount.toFixed(2)}`;
      }
    });
  }, []);

  // Filter courses by progress
  const filteredCourses = courses.filter((course) => {
    const totalLessons = course.lessons?.length ?? 0;
    const watchedLessons = course.lessons?.filter((l) => l.watched)?.length ?? 0;
    const progress = totalLessons > 0 ? (watchedLessons / totalLessons) * 100 : 0;
    return activeTab === 'Ongoing' ? progress < 100 : progress === 100;
  });

  return (
    <View className="flex-1" style={{ backgroundColor: '#f2f2f7' }}>
      <HeaderComponent title="My Courses" />

      {/* Courses */}
      {loading ? (
        <ActivityIndicator size="large" color="blue" className="mt-10" />
      ) : (
        <ScrollView className="px-4 mt-4">
          {filteredCourses.length === 0 ? (
            <Text className="text-center text-gray-400 mt-10">No courses found</Text>
          ) : (
            filteredCourses.map((course) => (
              <TouchableOpacity
                key={course._id}
                onPress={() =>
                  navigation.navigate('CourseDetails', {
                    course: {
                      ...course,
                      id: course.id ?? course._id,
                      price: course.price ?? 0,
                      instructor: course.instructor ?? {
                        _id: '',
                        firstName: 'Unknown',
                        lastName: '',
                        email: '',
                      },
                      createdAt: course.createdAt ?? '',
                      updatedAt: course.updatedAt ?? '',
                      lessons: course.lessons?.map((l) => ({
                        ...l,
                        id: l.id ?? l._id,
                      })),
                    },
                    courseId: course.id ?? course._id,
                    isPaid: !!course.price && course.price > 0,
                  })
                }
                className="bg-white rounded-xl flex-row mb-4 p-3"
              >
                <Image
                  source={{ uri: course.thumbnail || 'https://via.placeholder.com/150' }}
                  className="w-24 h-28 rounded-lg"
                  resizeMode="cover"
                />
                <View className="flex-1 ml-3">
                  <Text className="font-semibold text-lg">{course.title}</Text>
                  <View className="flex-row flex-wrap gap-1 mt-1 items-center">
                    <MaterialIcons name="access-time" color="gray" />
                    <Text className="text-md text-gray-600">
                      Duration: <Text className="font-semibold">{course.duration}</Text>
                    </Text>
                  </View>
                  <Text
                    className="text-md font-semibold text-gray-600 mt-1"
                    numberOfLines={1}
                  >
                    About:{' '}
                    <Text style={{ fontWeight: '400' }} className="text-gray-600">
                      {course.description}
                    </Text>
                  </Text>
                  <View className="mt-2 flex-row items-center gap-1">
                    <Text className="text-lg font-bold">
                      {currencyFormatter(course.price ?? 0)}
                    </Text>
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
