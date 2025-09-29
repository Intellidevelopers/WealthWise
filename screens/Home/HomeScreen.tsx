import React, { useEffect, useState, useCallback } from 'react';
import {
  ScrollView,
  ActivityIndicator,
  View,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import Header from '../../components/Header';
import SearchBar from '../../components/SearchBar';
import ActionButtons from '../../components/ActionButtons';
import FeaturedCoursesSection from '../../components/FeaturedCoursesSection';
import ShopLabel from '../../components/ShopLabel';
import PopularCoursesSection from '../../components/PopularCoursesSection';
import Categories from '../../components/Categories';
import { RootStackParamList } from '../../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  // 🔑 Check token + user
  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user'); // stored as JSON string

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
            firstName = parsedUser.firstName || ''; // 👈 adjust to your user object structure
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

  return (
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
      <Header />
      <SearchBar />
      <ActionButtons />
      <ShopLabel />
      <Categories />

      {!loading ? (
        <PopularCoursesSection />
      ) : (
        <View className="items-center justify-center py-10">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}
    </ScrollView>
  );
};

export default HomeScreen;
