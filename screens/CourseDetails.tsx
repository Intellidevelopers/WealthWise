import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  ActivityIndicator
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { colors } from '../components/colors';
import CourseHeader from '../components/CourseHeader';
import { Video, ResizeMode } from 'expo-av';


// Make sure you've configured Nativewind or a similar Tailwind setup

type Lesson = {
  id: string;
  title: string;
  duration: string;
  watched: boolean;
};

const LESSONS: Lesson[] = [
  { id: '1', title: 'Introduction to React', duration: '04:28 min', watched: true },
  { id: '2', title: 'Understanding React', duration: '06:12 min', watched: true },
  { id: '3', title: 'Create first React project', duration: '43:58 min', watched: false },
  { id: '4', title: 'Build React', duration: '26:15 min', watched: false },
];

const CourseDetails = () => {
  const [tab, setTab] = useState<'Lessons' | 'Description'>('Lessons');
const [isVideoPlaying, setIsVideoPlaying] = useState(false);
const [isLoading, setIsLoading] = useState(false);


  const renderLesson = ({ item }: { item: Lesson }) => (
    <TouchableOpacity className="flex-row items-center mb-6" activeOpacity={0.8}>
      {item.watched ? (
        // Watched: Show regular play icon
        <Ionicons name="play-circle" size={45} color="#6A1BFF" />
      ) : (
        // Unwatched: Show blurred play button
        <BlurView
          intensity={60}
          tint="light"
          className="w-[45px] h-[45px] rounded-full overflow-hidden justify-center items-center"
        >
          <Ionicons name="play-circle" size={45} color="#6A1BFF" />
        </BlurView>
      )}

      <View className="flex-1 ml-3">
        <Text
          className={`text-lg font-semibold ${!item.watched ? 'text-gray-400' : 'text-gray-800'}`}
          numberOfLines={1}
          style={{ fontFamily: 'SemiBold' }}
        >
          {item.title}
        </Text>
        <Text className={`${!item.watched ? 'text-gray-400' : 'text-gray-500'} text-sm mt-1`}>
          {item.duration}
        </Text>
      </View>

      <MaterialIcons
        name="keyboard-arrow-right"
        size={24}
        color={item.watched ? '#6A1BFF' : 'rgba(51,51,51,0.4)'}
      />
    </TouchableOpacity>

  );

  return (
    <View className="flex-1 bg-gray-100">
        <CourseHeader/>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>

<View className="mx-4 rounded-2xl overflow-hidden" style={{ height: 240 }}>
  {isVideoPlaying ? (
    <View className="w-full h-full relative">
      <Video
        source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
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
      source={require('../assets/images/banner.png')}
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




        <View className="flex-row justify-between px-4 mt-6">
          <View>
            <Text className="text-2xl text-gray-900" style={{fontFamily: 'SemiBold'}}>React Front To back</Text>
            <Text className="text-lg text-gray-600 mt-1" style={{fontFamily: 'Regular'}}>6h 30min • 7 lessons</Text>
          </View>
          <View style={{
            backgroundColor: colors.label, 
            height: 24,
            flexDirection: 'row', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            paddingHorizontal: 10,
            borderRadius: 15,
            gap: 6
            }}>
            <FontAwesome name="star" size={18} color="orange" />
            <Text className="text-lg font-bold text-orange-500">4.9</Text>
          </View>
        </View>

        <View className="flex-row mt-6 mx-4 mb-6" style={{borderBottomWidth: 1, borderColor: '#ddd'}}>
          {['Lessons', 'Description'].map((t) => (
            <TouchableOpacity key={t} onPress={() => setTab(t as any)} className="mr-6">
              <Text
                className={`text-xl font-semibold ${tab === t ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-400'}`}
                style={{fontFamily: 'SemiBold', width: 140, textAlign: 'center'}}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'Lessons' ? (
          <FlatList
            data={LESSONS}
            keyExtractor={(item) => item.id}
            renderItem={renderLesson}
            contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
          />
        ) : (
          <Text className="px-4 text-sm text-gray-700 leading-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet.
          </Text>
        )}
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 flex-row p-4 bg-white items-center border-t border-gray-200" style={{paddingBottom: 40}}>
        <View className="border border-purple-600 rounded-lg bg-white px-8 py-4 mr-4">
          <Text className="text-purple-600 text-md" style={{fontFamily: 'SemiBold'}}>Free</Text>
        </View>
        <TouchableOpacity className="flex-1 bg-purple-600 rounded-lg py-4 items-center">
          <Text className="text-white text-lg" style={{fontFamily: 'SemiBold'}}>Enroll Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CourseDetails;
