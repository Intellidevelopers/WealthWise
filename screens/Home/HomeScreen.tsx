import React, { useEffect, useState, useCallback } from 'react';
import {
  ActivityIndicator,
  View,
  RefreshControl,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import Header from '../../components/Header';
import SearchBar from '../../components/SearchBar';
import ActionButtons from '../../components/ActionButtons';
import ShopLabel from '../../components/ShopLabel';
import PopularCoursesSection from '../../components/PopularCoursesSection';
import Categories from '../../components/Categories';

import { RootStackParamList } from '../../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { searchCourses, fetchCourses as fetchCoursesAPI } from '../../api/auth.api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  // 🔑 Check login on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');

      if (!token) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        let firstName = '';
        if (userData) {
          try {
            const parsedUser = JSON.parse(userData);
            firstName = parsedUser.firstName || '';
          } catch (err) {
            console.log('Error parsing user data:', err);
          }
        }

        Toast.show({
          type: 'success',
          text1: `Welcome back${firstName ? `, ${firstName}` : ''}!`,
          position: 'top',
          visibilityTime: 2500,
        });
      }
    };

    checkAuth();
  }, [navigation]);

  // Load courses from API
  const fetchCourses = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchCoursesAPI(); // Replace with your API call
      setCourses(result || []);
    } catch (error) {
      console.log('Error fetching courses:', error);
      setCourses([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchCourses();
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setCourses([]);
      setModalVisible(false);
      return;
    }

    try {
      const results = await searchCourses(query);
      setCourses(results || []);
      setModalVisible(true);
    } catch (error) {
      console.log('Search error:', error);
      setCourses([]);
      setModalVisible(false);
    }
  };

  return (
    <>
      {/* MAIN SCREEN */}
      <FlatList<any> // ✅ tell TS that items are any
  data={[]} // empty list, only using header
  keyExtractor={(item, index) => index.toString()}
  showsVerticalScrollIndicator={false}
  style={{ backgroundColor: '#f2f2f7' }}
  refreshControl={
    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#9333ea']} />
  }
  renderItem={() => null} // ✅ dummy renderItem
  ListHeaderComponent={
    <>
      <StatusBar style="dark" backgroundColor="white" />

      {!loading ? (
        <Header />
      ) : (
        <View className="items-center justify-center py-10">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}

      <SearchBar onSearch={handleSearch} />
      <ActionButtons />
      <ShopLabel />

      {!loading ? (
        <Categories />
      ) : (
        <View className="items-center justify-center py-10">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}

      {!loading ? (
        <PopularCoursesSection />
      ) : (
        <View className="items-center justify-center py-10">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}
    </>
  }
/>


      {/* SEARCH RESULT MODAL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl p-4 max-h-[80%]">

            {/* Header */}
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-lg font-bold">Search Results</Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Text className="text-red-500 font-semibold">Close</Text>
              </Pressable>
            </View>

            {/* Results */}
            {courses.length === 0 ? (
              <Text className="text-gray-500">No courses found</Text>
            ) : (
              <FlatList
                data={courses}
                keyExtractor={(item, index) => item._id || index.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className="bg-white rounded-xl p-3 mb-3"
                    onPress={() =>
                      navigation.navigate('CourseDetails', {
                        course: {
                          ...item,
                          id: item.id ?? item._id,
                          price: item.price ?? 0,
                          createdAt: item.createdAt ?? '',
                          updatedAt: item.updatedAt ?? '',
                          lessons: item.lessons
                            ? item.lessons.map((lesson: any) => ({
                                ...lesson,
                                id: lesson.id ?? lesson._id,
                              }))
                            : undefined,
                        },
                        courseId: item.id ?? item._id,
                        isPaid: !!item.price && item.price > 0,
                      })
                    }
                  >
                    <Image
                      source={{
                        uri: item.thumbnail || 'https://via.placeholder.com/150',
                      }}
                      className="h-40 w-full rounded-lg"
                    />

                    <Text className="mt-2 font-bold text-lg">{item.title}</Text>
                    {item.duration && <Text className="text-gray-500">{item.duration}</Text>}
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </View>
      </Modal>
    </>
  );
};

export default HomeScreen;
