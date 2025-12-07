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

// Currency mapping based on region/country
const getCurrencyByRegion = (locale: string): string => {
  const regionCurrencyMap: { [key: string]: string } = {
    // North America
    'en-US': 'USD',
    'en-CA': 'CAD',
    'es-MX': 'MXN',
    
    // Europe
    'en-GB': 'GBP',
    'de-DE': 'EUR',
    'fr-FR': 'EUR',
    'es-ES': 'EUR',
    'it-IT': 'EUR',
    'nl-NL': 'EUR',
    
    // Asia
    'ja-JP': 'JPY',
    'zh-CN': 'CNY',
    'ko-KR': 'KRW',
    'en-IN': 'INR',
    'hi-IN': 'INR',
    'en-SG': 'SGD',
    'th-TH': 'THB',
    'vi-VN': 'VND',
    'id-ID': 'IDR',
    'ms-MY': 'MYR',
    'en-PH': 'PHP',
    
    // Middle East & Africa
    'ar-SA': 'SAR',
    'ar-AE': 'AED',
    'en-ZA': 'ZAR',
    'en-NG': 'NGN',
    'en-KE': 'KES',
    'en-EG': 'EGP',
    
    // Oceania
    'en-AU': 'AUD',
    'en-NZ': 'NZD',
    
    // South America
    'pt-BR': 'BRL',
    'es-AR': 'ARS',
    'es-CL': 'CLP',
    'es-CO': 'COP',
  };

  // Try exact match first
  if (regionCurrencyMap[locale]) {
    return regionCurrencyMap[locale];
  }

  // Try country code match (e.g., "en-NG" -> "NG")
  const countryCode = locale.split('-')[1];
  if (countryCode) {
    const matchedKey = Object.keys(regionCurrencyMap).find(
      key => key.endsWith(`-${countryCode}`)
    );
    if (matchedKey) {
      return regionCurrencyMap[matchedKey];
    }
  }

  // Default to NGN
  return 'NGN';
};

const PopularCoursesSection: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NavigationProp>();
  const [currencyFormatter, setCurrencyFormatter] = useState<(amount: number) => string>();
  const [userCurrency, setUserCurrency] = useState<string>('NGN');
  const [userLocale, setUserLocale] = useState<string>('en-NG');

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
      // Get user's locale (e.g., "en-NG", "en-US", "fr-FR")
      const locale = Localization.getLocales()[0]?.languageTag || 'en-NG';
      setUserLocale(locale);
      
      // Get currency based on locale/region
      const detectedCurrency = getCurrencyByRegion(locale);
      setUserCurrency(detectedCurrency);
      
      console.log('Detected Locale:', locale);
      console.log('Detected Currency:', detectedCurrency);
      
      // Create formatter
      return (amount: number) => {
        try {
          return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: detectedCurrency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          }).format(amount);
        } catch (error) {
          // Fallback if currency formatting fails
          return `${detectedCurrency} ${amount.toFixed(2)}`;
        }
      };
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
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: course.thumbnail }}
            style={{ 
              height: 208, 
              width: '100%',
              borderTopLeftRadius: 12, 
              borderTopRightRadius: 12 
            }}
            resizeMode="cover"
          />
          
          {/* Instructor Badge - Top Right */}
          <View 
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              backgroundColor: 'white',
              paddingVertical: 4,
              paddingHorizontal: 8,
              borderRadius: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 3,
            }}
          >
            <Text style={{ fontSize: 12, color: '#000', fontWeight: '500' }}>
              {course.instructor?.firstName}
            </Text>
          </View>
          
          {/* Price Overlay - Bottom Left */}
          <View 
            style={{
              position: 'absolute',
              bottom: 12,
              left: 12,
              backgroundColor: colors.primary,
              paddingVertical: 5,
              paddingHorizontal: 10,
              borderRadius: 30,
            }}
          >
            <Text style={{ fontSize: 16, color: '#fff', fontFamily: 'semiBold' }}>
              {currencyFormatter ? currencyFormatter(course.price ?? 0) : `${userCurrency} ${course.price ?? 0}`}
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
              fontFamily: 'SemiBold',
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
              alignItems: 'center',
            }}
          >
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              backgroundColor: '#f3e8ff', 
              padding: 4, 
              borderRadius: 30, 
              paddingHorizontal: 8 
            }}>
              <MaterialIcons name="timer" size={14} color="#9ca3af" />
              <Text style={{ fontSize: 12, color: '#6b7280', marginLeft: 4 }}>
                {course.duration}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="mt-4 mb-4">
      <View className="flex-row justify-between items-center px-4">
        <Text className="text-lg font-semibold text-gray-800">Popular Courses</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Courses' as never)}>
          <Text className="text-lg font-bold" style={{ color: colors.primary }}>See All</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-sm text-gray-500 px-4 mt-1">
        Most popular courses taken by students.
      </Text>

      {loading ? (
        <ActivityIndicator size="small" color={colors.primary} style={{ marginTop: 20 }} />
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