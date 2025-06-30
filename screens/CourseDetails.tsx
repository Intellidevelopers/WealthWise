import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  StyleSheet
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, AntDesign } from '@expo/vector-icons';
import { Video, ResizeMode } from 'expo-av';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import CourseHeader from '../components/CourseHeader';
import { colors } from '../components/colors';
import { createConversation, getUserById, enrollInCourse, checkEnrollmentStatus } from '../api/auth.api';
import { RootStackParamList } from '../types';
import moment from 'moment';

type CourseDetailsRouteProp = RouteProp<RootStackParamList, 'CourseDetails'>;

const CourseDetails = () => {
  const [tab, setTab] = useState<'Author' | 'Description'>('Author');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [instructor, setInstructor] = useState<any>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);


  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<CourseDetailsRouteProp>();
  const { course } = route.params;

  // 🛠 Safely extract instructor ID
  const getInstructorId = (instructor: string | { _id: string }) =>
    typeof instructor === 'string' ? instructor : instructor?._id;

  useEffect(() => {
    const loadInstructor = async () => {
      try {
        const instructorId = getInstructorId(course.instructor);
        if (!instructorId) return;

        const data = await getUserById(instructorId);
        setInstructor(data);
      } catch (err) {
        console.error('Failed to load instructor:', err);
      }
    };

    loadInstructor();
  }, []);

  useEffect(() => {
    const checkEnrollment = async () => {
      try {
        const res = await checkEnrollmentStatus(course._id);
        if (res?.enrollment?.paid) {
          setIsEnrolled(true);
        }
      } catch (err) {
        console.log('Not enrolled or error checking status:', err);
      }
    };

    checkEnrollment();
  }, []);

  const handleStartChat = async () => {
    try {
      if (!instructor?._id) return;
      setIsLoading(true);

      const conversation = await createConversation(instructor._id);
      setIsLoading(false);

      navigation.navigate('ChatScreen', {
        userId: instructor._id,
        userName: `${instructor.firstName} ${instructor.lastName}`,
        avatar: instructor.avatar,
        conversationId: { _id: conversation._id },
        participant: {
          _id: instructor._id,
          firstName: instructor.firstName,
          lastName: instructor.lastName,
          avatar: instructor.avatar,
        },
      });
    } catch (error) {
      console.error('Chat start failed:', error);
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-100">
      <CourseHeader />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Video / Thumbnail */}
        <View className="mx-4 rounded-2xl overflow-hidden" style={{ height: 240 }}>
          {isVideoPlaying ? (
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
          ) : (
            <ImageBackground
              source={{ uri: course.thumbnail }}
              imageStyle={{ borderRadius: 20, resizeMode: 'cover' }}
              style={{ height: '100%' }}
            >
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.3)']} className="absolute inset-0" />
              <TouchableOpacity
                className="absolute inset-0 justify-center items-center"
                onPress={() => {
                  if (isEnrolled) {
                    setIsVideoPlaying(true);
                  } else {
                    setShowEnrollModal(true);
                  }
                }}

              >
                <View className="w-14 h-14 rounded-full bg-purple-600 bg-opacity-60 justify-center items-center">
                  <Ionicons name="play" size={30} color="#FFF" />
                </View>

                {!isEnrolled && (
                  <Text className="text-white mt-2 text-sm font-semibold">
                    Enroll to watch
                  </Text>
                )}
              </TouchableOpacity>
            </ImageBackground>
          )}

          {isLoading && (
            <View className="absolute inset-0 justify-center items-center bg-black bg-opacity-30">
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}
        </View>

        {/* Course Info */}
        <View className="flex-row justify-between px-4 mt-6">
          <View>
            <Text className="text-2xl text-gray-900 font-semibold">{course.title}</Text>
            <Text className="text-lg text-gray-600 mt-1">Duration: {course.duration}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <AntDesign name="clockcircle" size={18} color="black" />
            <Text className="text-lg font-bold text-purple-500">
              {moment(course.createdAt).format('MMMM D, YYYY')}
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View className="flex-row mt-6 mx-4 mb-2 border-b border-gray-300">
          {['Author', 'Description'].map((t) => (
            <TouchableOpacity key={t} onPress={() => setTab(t as any)} className="mr-6">
              <Text
                className={`text-xl font-semibold ${
                  tab === t ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-400'
                }`}
                style={{ width: 140, textAlign: 'center' }}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {tab === 'Author' ? (
          instructor ? (
            <View className="px-4 pt-4">
              <View className="bg-purple-100 p-4 rounded-lg">
                <View className="flex-row items-start">
                  <Image
                    source={{ uri: instructor.avatar || 'https://i.pravatar.cc/150?u=fallback' }}
                    className="w-16 h-16 rounded-full"
                  />
                  <View className="ml-4">
                    <Text className="text-lg font-semibold text-gray-800">
                      {instructor.firstName} {instructor.lastName}
                    </Text>
                    <Text className="text-sm text-gray-600 mt-1">{instructor.email}</Text>
                    <Text className="text-xs text-gray-400 mt-2">
                      Joined: {new Date(instructor.createdAt).toDateString()}
                    </Text>
                  </View>
                </View>
              </View>

              <View className="mt-4 bg-white rounded-2xl p-5">
                <Text className="text-xl font-semibold text-gray-900 mb-2">Instructor Details</Text>

                <Text className="text-sm text-gray-500">Specialization</Text>
                <Text className="text-base text-gray-800 mt-1 mb-3">
                  {instructor.specialization || 'N/A'}
                </Text>

                <Text className="text-sm text-gray-500">Bio</Text>
                <Text className="text-base text-gray-800 mt-1">
                  {instructor.bio || 'No bio available'}
                </Text>
              </View>
            </View>
          ) : (
            <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 30 }} />
          )
        ) : (
          <Text className="px-4 text-lg text-gray-700 leading-6">
            {course.description || 'No description available.'}
          </Text>
        )}
      </ScrollView>

      {/* Footer */}
      <View className="absolute bottom-0 left-0 right-0 flex-row p-4 bg-white items-center border-t border-gray-200" style={{ paddingBottom: 40 }}>
        <View className="border border-purple-600 rounded-lg bg-white px-8 py-4 mr-4">
          <Text className="text-purple-600 text-md font-semibold">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </Text>
        </View>

        <TouchableOpacity
          disabled={isEnrolled}
          className={`flex-1 rounded-lg py-4 items-center ${
            isEnrolled ? 'bg-gray-400' : 'bg-purple-600'
          }`}
          onPress={async () => {
            if (isEnrolled) return;
            try {
              setIsLoading(true);
              const res = await enrollInCourse(course._id);
              if (res?.enrollment?.paid) {
                setIsEnrolled(true);
                setShowSuccessModal(true);
              } else {
                setShowPaymentModal(true);
              }
            } catch (err) {
              console.error('Enrollment failed:', err);
            } finally {
              setIsLoading(false);
            }
          }}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text className="text-white text-lg font-semibold">
              {isEnrolled ? 'Enrolled' : 'Enroll Now'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity className="items-center ml-2" onPress={handleStartChat}>
          {isLoading ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Ionicons name="chatbubble-ellipses" size={50} color={colors.primary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Enrollment Success Modal */}
      {showSuccessModal && (
        <View style={styles.overlay}>
          <View className="bg-white p-6 rounded-2xl w-3/4 items-center">
            <Ionicons name="checkmark-circle" size={60} color="green" />
            <Text className="text-xl font-semibold text-center my-4 text-gray-800">
              Course Enrolled Successfully!
            </Text>
            <TouchableOpacity
              onPress={() => setShowSuccessModal(false)}
              className="bg-purple-600 rounded-lg py-3 px-6 mt-2"
            >
              <Text className="text-white font-semibold text-center">Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

{showEnrollModal && (
  <View style={styles.overlay}>
    <View style={styles.modal}>
      <Ionicons name="lock-closed" size={50} color="#a855f7" />
      <Text style={styles.title}>
        Enroll in this course to access the video content.
      </Text>
      <TouchableOpacity onPress={() => setShowEnrollModal(false)} style={styles.button}>
        <Text style={styles.buttonText}>Okay</Text>
      </TouchableOpacity>
    </View>
  </View>
)}

    </View>
  );
};

export default CourseDetails;
const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    // You can make it semi-transparent if you want a backdrop effect
    backgroundColor: 'rgba(0, 0, 0, 0.53)', // Fully transparent
  },
  modal: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    marginVertical: 20,
  },
  button: {
    backgroundColor: '#a855f7',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
