import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { fetchCourses } from '../api/auth.api';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useNavigation } from '@react-navigation/native';
import * as Localization from 'expo-localization';
import moment from 'moment';
import { colors } from '../components/colors';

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

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 48 = padding (16*2) + gap (16)

// Currency mapping based on region/country
const getCurrencyByRegion = (locale: string): string => {
  const regionCurrencyMap: { [key: string]: string } = {
    'en-US': 'USD', 'en-CA': 'CAD', 'es-MX': 'MXN',
    'en-GB': 'GBP', 'de-DE': 'EUR', 'fr-FR': 'EUR', 'es-ES': 'EUR', 'it-IT': 'EUR', 'nl-NL': 'EUR',
    'ja-JP': 'JPY', 'zh-CN': 'CNY', 'ko-KR': 'KRW', 'en-IN': 'INR', 'hi-IN': 'INR',
    'en-SG': 'SGD', 'th-TH': 'THB', 'vi-VN': 'VND', 'id-ID': 'IDR', 'ms-MY': 'MYR', 'en-PH': 'PHP',
    'ar-SA': 'SAR', 'ar-AE': 'AED', 'en-ZA': 'ZAR', 'en-NG': 'NGN', 'en-KE': 'KES', 'en-EG': 'EGP',
    'en-AU': 'AUD', 'en-NZ': 'NZD',
    'pt-BR': 'BRL', 'es-AR': 'ARS', 'es-CL': 'CLP', 'es-CO': 'COP',
  };

  if (regionCurrencyMap[locale]) {
    return regionCurrencyMap[locale];
  }

  const countryCode = locale.split('-')[1];
  if (countryCode) {
    const matchedKey = Object.keys(regionCurrencyMap).find(
      key => key.endsWith(`-${countryCode}`)
    );
    if (matchedKey) {
      return regionCurrencyMap[matchedKey];
    }
  }

  return 'NGN';
};

const AllCourses = () => {
  const navigation = useNavigation<NavigationProp>();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currencyFormatter, setCurrencyFormatter] = useState<(amount: number) => string>();
  const [userCurrency, setUserCurrency] = useState<string>('NGN');

  useEffect(() => {
    const initCurrencyFormatter = () => {
      const locale = Localization.getLocales()[0]?.languageTag || 'en-NG';
      const detectedCurrency = getCurrencyByRegion(locale);
      setUserCurrency(detectedCurrency);
      
      return (amount: number) => {
        try {
          return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: detectedCurrency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          }).format(amount);
        } catch (error) {
          return `${detectedCurrency} ${amount.toFixed(2)}`;
        }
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
      style={{
        width: CARD_WIDTH,
        backgroundColor: 'white',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
      }}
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
          isPaid: (item.price ?? 0) > 0,
        })
      }
    >
      {/* Thumbnail with Overlay */}
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: item.thumbnail }}
          style={{ width: '100%', height: 140 }}
          resizeMode="cover"
        />
        
        {/* Price Badge - Bottom Left */}
        <View 
          style={{
            position: 'absolute',
            bottom: 8,
            left: 8,
            backgroundColor: colors.primary,
            paddingVertical: 6,
            paddingHorizontal: 10,
            borderRadius: 30,
          }}
        >
          <Text style={{ fontSize: 14, color: '#fff', fontFamily: 'Regular' }}>
            {currencyFormatter ? currencyFormatter(item.price ?? 0) : `${userCurrency} ${item.price ?? 0}`}
          </Text>
        </View>

        {/* Free/Pro Badge - Top Right */}
        <View
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: (item.price ?? 0) === 0 ? '#dcfce7' : '#fee2e2',
            paddingVertical: 4,
            paddingHorizontal: 8,
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              fontSize: 10,
              color: (item.price ?? 0) === 0 ? '#16a34a' : '#dc2626',
            }}
          >
            {(item.price ?? 0) === 0 ? 'Free' : 'Pro'}
          </Text>
        </View>
      </View>

      {/* Course Info */}
      <View style={{ padding: 12 }}>
        <Text
          numberOfLines={2}
          style={{
            fontSize: 14,
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: 8,
            lineHeight: 18,
            fontFamily: 'SemiBold',
          }}
        >
          {item.title}
        </Text>

        {/* Instructor */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 6,
          }}
        >
          <MaterialIcons name="person-outline" size={14} color="#6b7280" />
          <Text
            numberOfLines={1}
            style={{
              fontSize: 11,
              color: '#6b7280',
              marginLeft: 4,
              flex: 1,
            }}
          >
            {item.instructor?.firstName ?? 'Unknown'} {item.instructor?.lastName ?? ''}
          </Text>
        </View>

        {/* Duration */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 6,
          }}
        >
          <MaterialIcons name="timer" size={14} color="#6b7280" />
          <Text
            style={{
              fontSize: 11,
              color: '#6b7280',
              marginLeft: 4,
            }}
          >
            {item.duration}
          </Text>
        </View>

        {/* Date */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <MaterialIcons name="calendar-today" size={12} color="#9ca3af" />
          <Text
            style={{
              fontSize: 10,
              color: '#9ca3af',
              marginLeft: 4,
            }}
          >
            {moment(item.createdAt).format('MMM D, YYYY')}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-16">
      {/* Header */}
      <View className="mb-6 flex-row items-center">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-12">
          <MaterialIcons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold">Courses</Text>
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
        <MaterialIcons name="search" size={20} color="#6b7280" />
      </View>

      {/* Loader or Course List */}
      {loading ? (
        <ActivityIndicator size="large" color="#9333ea" />
      ) : (
        <FlatList
          key="grid-2-columns"
          data={filteredCourses}
          renderItem={renderItem}
          keyExtractor={(item) => item.id ?? item._id ?? ''}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: 'space-between',
          }}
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

export default AllCourses;