import React, { useCallback, useEffect, useState } from 'react';
import {
  View, Text, ScrollView, ImageBackground, TouchableOpacity,
  ActivityIndicator, Image, StyleSheet
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';
import { Video, ResizeMode } from 'expo-av';
import { useNavigation, useRoute, RouteProp, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import CourseHeader from '../components/CourseHeader';
import { colors } from '../components/colors';
import {
  createConversation, getUserById, enrollInCourse,
  checkEnrollmentStatus, getLessonsByCourse
} from '../api/auth.api';
import { RootStackParamList } from '../types';
import moment from 'moment';
import { getReviewsByCourse } from '../api/reviewApi';
import SmartVideoPlayer from '../components/SmartVideoPlayer';
import AsyncStorage from '@react-native-async-storage/async-storage';

type CourseDetailsRouteProp = RouteProp<RootStackParamList, 'CourseDetails'>;

type Review = {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  student: {
    _id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
};

type Lesson = {
  _id: string;
  title: string;
  description: string;
  duration: string;
  video: string;
  course: string;
  createdAt: string;
};

const CourseDetails = () => {
const [tab, setTab] = useState<"Lessons" | "Author" | "Description" | "Reviews">("Lessons");

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // For enroll/chat/video
  const [isScreenLoading, setIsScreenLoading] = useState(true); // ✅ New global screen loader
  const [instructor, setInstructor] = useState<any>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [playingLesson, setPlayingLesson] = useState<Lesson | null>(null);
const [reviews, setReviews] = useState<Review[]>([]);
const [reviewsLoading, setReviewsLoading] = useState(false);


  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<CourseDetailsRouteProp>();
  const { course } = route.params;

  const getInstructorId = (instructor: string | { _id: string }) =>
    typeof instructor === 'string' ? instructor : instructor?._id;

  useFocusEffect(
  useCallback(() => {
    const loadCourseDetails = async () => {
      setIsScreenLoading(true);
      try {
        const instructorId = getInstructorId(course.instructor);
        if (instructorId) {
          const data = await getUserById(instructorId);
          setInstructor(data);
        }

        const res = await checkEnrollmentStatus(course._id);
        if (res?.enrollment?.paid) setIsEnrolled(true);

        const lessonData = await getLessonsByCourse(course._id);
        setLessons(lessonData);

        // ✅ Always reload reviews when screen is focused
        setReviewsLoading(true);
        const reviewData = await getReviewsByCourse(course._id);
        setReviews(reviewData.reviews || []);
      } catch (error) {
        console.error("Error loading course details:", error);
      } finally {
        setIsScreenLoading(false);
        setReviewsLoading(false);
      }
    };

    loadCourseDetails();
  }, [course._id])
);


  useEffect(() => {
  const loadInitialData = async () => {
    setIsScreenLoading(true);
    try {
      const instructorId = getInstructorId(course.instructor);
      if (instructorId) {
        const data = await getUserById(instructorId);
        setInstructor(data);
      }

      const res = await checkEnrollmentStatus(course._id);
      if (res?.enrollment?.paid) setIsEnrolled(true);

      const lessonData = await getLessonsByCourse(course._id);
      setLessons(lessonData);

      // ✅ Fetch reviews
      setReviewsLoading(true);
      const reviewData = await getReviewsByCourse(course._id);
      setReviews(reviewData.reviews || []);
    } catch (error) {
      console.error("Error loading course details:", error);
    } finally {
      setIsScreenLoading(false);
      setReviewsLoading(false);
    }
  };

  loadInitialData();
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

  const activeVideoUri = playingLesson?.video || course.video;

  // ✅ Full screen loader
  if (isScreenLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <CourseHeader />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <View className="mx-4 rounded-lg overflow-hidden" style={{ height: 240 }}>
          {isEnrolled ? (
            <>
              <SmartVideoPlayer source={activeVideoUri || ""} />

              {playingLesson && (
                <TouchableOpacity
                  onPress={() => setPlayingLesson(null)}
                  className="absolute top-2 right-2 bg-black bg-opacity-50 px-3 py-1 rounded-full z-10"
                >
                  <Text className="text-white text-xs font-medium">Back to Course Video</Text>
                </TouchableOpacity>
              )}
            </>
          ) : (
            <ImageBackground
              source={{ uri: course.thumbnail }}
              imageStyle={{ borderRadius: 2, resizeMode: 'cover' }}
              style={{ height: '100%' }}
            >
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.3)']} className="absolute inset-0" />
              <TouchableOpacity
                className="absolute inset-0 justify-center items-center"
                onPress={() => setShowEnrollModal(true)}
              >
                <View className="w-14 h-14 rounded-full bg-purple-600 bg-opacity-60 justify-center items-center">
                  <MaterialIcons name="play-arrow" size={30} color="#FFF" />
                </View>
                <Text className="text-white mt-2 text-sm font-semibold">Enroll to watch</Text>
              </TouchableOpacity>
            </ImageBackground>
          )}
          {isLoading && (
            <View className="absolute inset-0 justify-center items-center bg-black bg-opacity-30">
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}
        </View>

        <View className="flex-row flex-1 justify-between px-4 mt-6">
          <View>
            <Text className="text-lg text-gray-900 font-bold">{course.title}</Text>
            <View className="flex-row items-center gap-2">
              <Feather name="clock" size={18} color="black" />
              <Text className="text-md font-bold" style={{ color: colors.primary }}>
                {moment(course.createdAt).format('MMMM D, YYYY')}
              </Text>
            </View>
            <Text className="text-sm text-gray-700 mt-1">Duration: {course.duration}</Text>
          </View>
        </View>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={{
    marginTop: 24,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  }}
>
  {['Lessons', 'Author', 'Description', 'Reviews'].map((t) => (
    <TouchableOpacity key={t} onPress={() => setTab(t as any)}>
      <Text
        style={{
          width: 95,
          textAlign: 'center',
          fontSize: 16,
          fontWeight: '600',
          color: tab === t ? colors.primary : '#9ca3af', // purple or gray
          borderBottomWidth: tab === t ? 2 : 0,
          borderBottomColor: tab === t ? colors.primary : 'transparent',
          paddingBottom: 6,
        }}
      >
        {t}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView>


        {tab === 'Lessons' && (
          <View className="px-4 pt-4">
            {lessons.length === 0 ? (
              <Text className="text-gray-500">No lessons available.</Text>
            ) : (
              lessons.map((lesson) => (
                <View key={lesson._id} className="flex-row items-start gap-2 bg-white p-4 rounded-lg mb-4">
                  {isEnrolled ? (
                    <TouchableOpacity
                      onPress={() => setPlayingLesson(lesson)}
                      className="w-12 h-12 rounded-full justify-center items-center"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <MaterialIcons name="play-arrow" size={20} color="#fff" />
                    </TouchableOpacity>
                  ) : (
                    <View className="w-12 h-12 bg-gray-100 rounded-full justify-center items-center">
                      <MaterialIcons name="lock" size={20} color="gray" />
                    </View>
                  )}

                  <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800">{lesson.title}</Text>
                    <Text className="text-sm text-gray-500 mt-1">{lesson.description}</Text>
                  </View>

                  <Text className="text-sm font-bold ml-auto" style={{ color: colors.primary }}>{lesson.duration}</Text>
                </View>
              ))
            )}
          </View>
        )}

        {tab === 'Author' ? (
          instructor ? (
            <View className="px-4 pt-4">
              <View className="bg-gray-200 p-4 rounded-lg">
                <View className="flex-row items-center justify-between">
                  <Image
                    source={{ uri: instructor.avatar }}
                    className="w-16 h-16 rounded-full"
                  />
                  <View className="ml-4">
                    <Text className="text-lg font-semibold text-gray-800">
                      {instructor.firstName} {instructor.lastName}
                    </Text>
                    <Text className="text-sm text-gray-600 mt-1">{instructor.email}</Text>
                    <Text className="text-xs text-gray-500 mt-2">
                      Joined: {new Date(instructor.createdAt).toDateString()}
                    </Text>
                  </View>
                  <TouchableOpacity
  onPress={() =>
    navigation.navigate('WriteReview', {
      courseId: course._id,
      instructorId: instructor?._id || course.instructor?._id,
    })
  }
>
  <Text className='font-bold border border-1 p-2' style={{ color: colors.primary, borderColor: colors.primary }}>
    Write review
  </Text>
</TouchableOpacity>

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
        ) : tab === 'Description' ? (
          <Text style={{ lineHeight: 25 }} className="px-4 mt-6 text-md text-gray-500 leading-6">
            {course.description || 'No description available.'}
          </Text>
        ) : tab === 'Reviews' && (
  <View className="px-4 pt-4 pb-10">
    {/* ⭐ Overall Rating Section */}
    <View className="bg-white rounded-2xl p-5 mb-5 shadow-sm mb-4">
      <Text className="text-xl font-bold text-gray-800 mb-2">Student Reviews</Text>

      {reviewsLoading ? (
        <ActivityIndicator size="small" color={colors.primary} />
      ) : reviews.length === 0 ? (
        <Text className="text-gray-500 text-sm mt-2">No reviews yet.</Text>
      ) : (
        <>
          {/* ✅ Average rating */}
          <View className="flex-row items-center mb-3">
            <Text className="text-4xl font-extrabold mr-2" style={{ color: colors.primary }}>
              {(
                reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
              ).toFixed(1)}
            </Text>

            <View className="flex-row items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <MaterialIcons
                  key={star}
                  name={
                    star <=
                    Math.round(
                      reviews.reduce((acc, r) => acc + r.rating, 0) /
                        reviews.length
                    )
                      ? "star"
                      : "star-outline"
                  }
                  size={22}
                  color="#fbbf24"
                />
              ))}
            </View>
          </View>

          <Text className="text-gray-500 text-sm mb-3">
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
          </Text>
        </>
      )}

      {/* ✏️ Write review button */}
      <TouchableOpacity
        className="rounded-full py-3 px-6 mt-2 self-start"
        style={{ backgroundColor: colors.primary }}
        onPress={() =>
          navigation.navigate("WriteReview", {
            courseId: course._id,
            instructorId: instructor?._id || course.instructor?._id,
          })
        }
      >
        <Text className="text-white font-semibold">Write a Review</Text>
      </TouchableOpacity>
    </View>

    {/* 💬 Review List */}
    {!reviewsLoading &&
      reviews.map((rev) => (
        <View
          key={rev._id}
          className="bg-white rounded-2xl p-4 mb-4 shadow-sm flex-row"
        >
          {rev.student?.avatar ? (
            <Image
              source={{ uri: rev.student.avatar }}
              className="w-12 h-12 rounded-full mr-4"
            />
          ) : (
            <View className="w-12 h-12 rounded-full bg-purple-200 justify-center items-center mr-4">
              <Text className="text-purple-700 font-bold text-lg">
                {rev.student?.firstName?.[0]}
                {rev.student?.lastName?.[0]}
              </Text>
            </View>
          )}

          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <Text className="font-semibold text-gray-800">
                {rev.student?.firstName} {rev.student?.lastName}
              </Text>
              <Text className="text-xs text-gray-400">
                {moment(rev.createdAt).fromNow()}
              </Text>
            </View>

            <View className="flex-row mt-1 mb-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <MaterialIcons
                  key={s}
                  name={s <= rev.rating ? "star" : "star-outline"}
                  size={16}
                  color="#fbbf24"
                />
              ))}
            </View>

            <Text className="text-gray-600 text-sm">{rev.comment}</Text>
          </View>
        </View>
      ))}
  </View>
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
    const token = await AsyncStorage.getItem('token'); // ← now using AsyncStorage only
    
    const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/payment/pay`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // replace with actual user token
      },
      body: JSON.stringify({ courseId: course._id }),
    });

    const data = await response.json();
    if (response.ok && data.link) {
      navigation.navigate("PaymentScreen", {
        paymentUrl: data.link,
        courseId: course._id,
        title: course.title,
      });
    } else {
      alert("Unable to start payment. Please try again.");
    }
  } catch (error) {
    console.error("Payment error:", error);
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
            <MaterialIcons name="chat" size={50} color={colors.primary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Modals */}
      {showSuccessModal && (
        <View style={styles.overlay}>
          <View className="bg-white p-6 rounded-2xl w-3/4 items-center">
            <MaterialIcons name="check" size={60} color="green" />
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
            <MaterialIcons name="lock" size={50} color="#a855f7" />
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
    backgroundColor: 'rgba(0, 0, 0, 0.53)',
  },
  modal: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 8,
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
