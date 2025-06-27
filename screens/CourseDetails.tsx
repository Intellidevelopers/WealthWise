import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome, AntDesign } from '@expo/vector-icons';
import { colors } from '../components/colors';
import CourseHeader from '../components/CourseHeader';
import { Video, ResizeMode } from 'expo-av';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

type CourseDetailsRouteProp = RouteProp<RootStackParamList, 'CourseDetails'>;

const CourseDetails = () => {
  const [tab, setTab] = useState<'Author' | 'Description'>('Author');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const route = useRoute<CourseDetailsRouteProp>();
  const { course } = route.params;

// At the top of CourseDetails component
const instructor = {
  _id: course.instructor?._id,
  name: `${course.instructor?.firstName || ''} ${course.instructor?.lastName || ''}`,
  email: course.instructor?.email,
  joinedAt: course.createdAt,
  avatar: require('../assets/avatar.png'), // Default avatar
};


  return (
    <View className="flex-1 bg-gray-100">
      <CourseHeader />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Video/Thumbnail Section */}
        <View className="mx-4 rounded-2xl overflow-hidden" style={{ height: 240 }}>
          {isVideoPlaying ? (
            <View className="w-full h-full relative">
              <Video
                source={{ uri: course.video || 'https://www.w3schools.com/html/mov_bbb.mp4' }}
                useNativeControls
                resizeMode={ResizeMode.COVER}
                shouldPlay
                onLoadStart={() => setIsLoading(true)}
                onReadyForDisplay={() => setIsLoading(false)}
                onError={(e) => {
                  console.error('Video error:', e);
                  setIsLoading(false);
                }}
                style={{ width: '100%', height: '100%' }}
              />
              {isLoading && (
                <View className="absolute inset-0 justify-center items-center bg-black bg-opacity-30">
                  <ActivityIndicator size="large" color="#ffffff" />
                </View>
              )}
            </View>
          ) : (
            <ImageBackground
              source={{ uri: course.thumbnail }}
              className="w-full"
              imageStyle={{ borderRadius: 20, resizeMode: 'cover' }}
              style={{ height: '100%' }}
            >
              <LinearGradient
                colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.3)']}
                className="absolute inset-0"
              />
              <TouchableOpacity
                className="absolute inset-0 justify-center items-center"
                onPress={() => {
                  setIsVideoPlaying(true);
                  setIsLoading(true);
                }}
              >
                <View className="w-14 h-14 rounded-full bg-purple-600 bg-opacity-60 justify-center items-center">
                  <Ionicons name="play" size={30} color="#FFF" />
                </View>
              </TouchableOpacity>
            </ImageBackground>
          )}
        </View>

        {/* Course Info */}
        <View className="flex-row justify-between px-4 mt-6">
          <View>
            <Text className="text-2xl text-gray-900" style={{ fontFamily: 'SemiBold' }}>
              {course.title}
            </Text>
            <Text className="text-lg text-gray-600 mt-1" style={{ fontFamily: 'Regular' }}>
              {course.duration}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: colors.label,
              height: 24,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 10,
              borderRadius: 15,
              gap: 6,
            }}
          >
            <FontAwesome name="star" size={18} color="orange" />
            <Text className="text-lg font-bold text-orange-500">
              {course.rating?.toFixed(1) || '4.9'}
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View
          className="flex-row mt-6 mx-4 mb-2"
          style={{ borderBottomWidth: 1, borderColor: '#ddd' }}
        >
          {['Author', 'Description'].map((t) => (
            <TouchableOpacity key={t} onPress={() => setTab(t as any)} className="mr-6">
              <Text
                className={`text-xl font-semibold ${
                  tab === t ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-400'
                }`}
                style={{ fontFamily: 'SemiBold', width: 140, textAlign: 'center' }}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {tab === 'Author' ? (
          <View className="px-4 pt-4">
            <View className="bg-purple-100 p-4 rounded-lg">
              <View className="flex-row items-start">
                <Image source={instructor.avatar} className="w-16 h-16 rounded-full" />
                <View className="ml-4">
                  <Text className="text-lg font-semibold text-gray-800">{instructor.name}</Text>
                  <Text className="text-sm text-gray-600 mt-1">{instructor.email}</Text>
                  <Text className="text-xs text-gray-400 mt-2">
                    Joined: {new Date(instructor.joinedAt).toDateString()}
                  </Text>
                </View>
              </View>
            </View>

            <View className="mb-4 pt-4">
          <View className="bg-white rounded-2xl p-5">
            <Text className="text-xl font-semibold text-gray-900 mb-2">Instructor Details</Text>

            {/* Specialization */}
            <View className="mb-4">
              <Text className="text-sm text-gray-500">Specialization</Text>
              <Text className="text-base text-gray-800 mt-1">
                Financial Planning, Investment Strategies
              </Text>
            </View>

            {/* Divider */}
            <View className="h-px bg-gray-400 my-2" />

            {/* Contact */}
            <View className='flex-row items-center justify-between'>
              <View>
              <Text className="text-sm text-gray-500">Contact</Text>
              <Text className="text-base text-gray-800 mt-1">[ Contact hidden ]</Text>
            </View>
            </View>
          </View>
        </View>
          </View>
        ) : (
          <Text className="px-4 text-lg text-gray-700 leading-6">
            {course.description || 'No description available'}
          </Text>
        )}

        

      </ScrollView>

      {/* Footer */}
      <View
        className="absolute bottom-0 left-0 right-0 flex-row p-4 bg-white items-center border-t border-gray-200"
        style={{ paddingBottom: 40 }}
      >
        <View className="border border-purple-600 rounded-lg bg-white px-8 py-4 mr-4">
          <Text className="text-purple-600 text-md" style={{ fontFamily: 'SemiBold' }}>
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </Text>
        </View>
        <TouchableOpacity
          // onPress={() => navigation.navigate('CoursePaymentSummary', { course })}
          className="flex-1 bg-purple-600 rounded-lg py-4 items-center"
        >
          <Text className="text-white text-lg" style={{ fontFamily: 'SemiBold' }}>
            Enroll Now
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
              className="items-center ml-2"
              // onPress={() =>
              //   navigation.navigate('ChatScreen', {
              //     userId: instructor._id,
              //     userName: instructor.name,
              //     avatar: instructor.avatar,
              //   })
              // }
            >
            <Ionicons name="chatbubble-ellipses" size={50} color={colors.primary} />
          </TouchableOpacity>
      </View>
    </View>
  );
};

export default CourseDetails;
