// screens/HomeScreen.tsx
import React, { useEffect } from 'react'
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native'
import Toast from 'react-native-toast-message'
import Header from '../../components/Header'
import SearchBar from '../../components/SearchBar'
import ActionButtons from '../../components/ActionButtons'
import FeaturedCoursesSection from '../../components/FeaturedCoursesSection'

const sampleCourses = [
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
  {
    title: 'React Front To Back Master React (7 lessons)',
    duration: '6h 30min',
    rating: 4.9,
    image: require('../../assets/images/banner.png'),
  },
]

const HomeScreen = () => {
  // show welcome toast once on mount
  useEffect(() => {
    Toast.show({
      type: 'success',
      text1: 'Welcome back, Josiah!',
      position: 'top',
      visibilityTime: 5000,
    })
  }, [])

  return (
    <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" />
      <ScrollView>
        <Header userName="Josiah" />
        <SearchBar />
        <ActionButtons />
        <FeaturedCoursesSection courses={sampleCourses} />
        <FeaturedCoursesSection courses={sampleCourses} />
      </ScrollView>
      {/* Toast portal */}
      <Toast />
    </ScrollView>
  )
}

export default HomeScreen