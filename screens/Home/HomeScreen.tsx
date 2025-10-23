import React, { useEffect, useState, useCallback } from 'react';
import {
  ScrollView,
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
import { searchCourses } from '../../api/auth.api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  // 🔑 Check token + user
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
          visibilityTime: 3000,
        });
      }
    };
    checkAuth();
  }, [navigation]);

  const fetchCourses = useCallback(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      setCourses([
        {
          title: 'React Front To Back Master React (7 lessons)',
          duration: '6h 30min',
          rating: 4.9,
          image: require('../../assets/images/banner.png'),
        },
        {
          title: 'Difficult Things About Education (8 lessons)',
          duration: '8h 30min',
          rating: 4.8,
          image: require('../../assets/images/banner.png'),
        },
      ]);
      setLoading(false);
      setRefreshing(false);
    }, 1000);

    return () => clearTimeout(timeout);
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
    const results = await searchCourses(query);
    setCourses(results);
    setModalVisible(true); // 👈 open modal when results are available
  };

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-gray-100"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#9333ea']}
          />
        }
      >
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
      </ScrollView>

      {/* 🔽 Custom Modal Bottom Sheet */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl p-4 max-h-[80%]">
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-lg font-bold">Search Results</Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Text className="text-red-500 font-semibold">Close</Text>
              </Pressable>
            </View>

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
      {item.duration && (
        <Text className="text-gray-500">{item.duration}</Text>
      )}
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
