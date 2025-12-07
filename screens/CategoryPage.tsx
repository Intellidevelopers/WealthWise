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
  Dimensions,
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

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 48 = padding (16*2) + gap (16)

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
      {/* Thumbnail */}
      <View className="relative">
        <Image
          source={{ uri: item.thumbnail }}
          style={{ width: '100%', height: 140 }}
          resizeMode="cover"
        />
        {/* Free/Pro Badge */}
        <View
          className="absolute top-2 right-2 px-2 py-1 rounded-full"
          style={{
            backgroundColor: item.price === 0 ? '#dcfce7' : '#fee2e2',
          }}
        >
          <Text
            style={{
              fontSize: 10,
              fontWeight: '600',
              color: item.price === 0 ? '#16a34a' : '#dc2626',
            }}
          >
            {item.price === 0 ? 'Free' : 'Pro'}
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
            marginBottom: 6,
            lineHeight: 18,
          }}
        >
          {item.title}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 4,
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
            {item.instructor?.firstName ?? 'N/A'} {item.instructor?.lastName ?? ''}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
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
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-16">
      <TouchableOpacity
        className="flex-row items-center mb-6 gap-2"
        onPress={() => navigation.goBack()}
      >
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
          key="grid-2-columns"
          data={filteredCourses}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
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

export default CategoryPage;