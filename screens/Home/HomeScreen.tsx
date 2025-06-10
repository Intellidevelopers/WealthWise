import React, { useEffect, useState } from 'react'
import {
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  View,
} from 'react-native'
import Toast from 'react-native-toast-message'
import Header from '../../components/Header'
import SearchBar from '../../components/SearchBar'
import ActionButtons from '../../components/ActionButtons'
import FeaturedCoursesSection from '../../components/FeaturedCoursesSection'
import { StatusBar } from 'expo-status-bar'
import ShopLabel from '../../components/ShopLabel'
import PopularCoursesSection from '../../components/PopularCoursesSection'

const HomeScreen = () => {
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Toast.show({
      type: 'success',
      text1: 'Welcome back, Josiah!',
      position: 'top',
      visibilityTime: 5000,
    })

    // Simulate fetch delay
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
      ])
      setLoading(false)
    }, 100) // small delay for smoother load

    return () => clearTimeout(timeout)
  }, [])

  return (
    <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-gray-100">
      <StatusBar style='dark' backgroundColor='white' />
      <Header userName="Josiah" />
      <SearchBar />
      <ActionButtons />
      <ShopLabel />
      {!loading ? (
        <>
          <FeaturedCoursesSection courses={courses} />
          <PopularCoursesSection/>
        </>
      ) : (
        <View className="items-center justify-center py-10">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}
      <Toast />
    </ScrollView>
  )
}

export default HomeScreen
