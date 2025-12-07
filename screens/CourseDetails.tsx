// Fixed CourseDetails.tsx - Reviews tab navigation issue

import React, { useCallback, useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  ActivityIndicator, StyleSheet, Image
} from 'react-native';
import { Feather, MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import moment from 'moment';

import CourseHeader from '../components/CourseHeader';
import SmartVideoPlayer from '../components/SmartVideoPlayer';
import { colors } from '../components/colors';
import {
  createConversation, getUserById,
  getLessonsByCourse
} from '../api/auth.api';
import PaymentService from "../api/payment";
import { getReviewsByCourse } from '../api/reviewApi';
import { RootStackParamList } from '../types';
import Toast from 'react-native-toast-message';
import * as WebBrowser from 'expo-web-browser';

type CourseDetailsRouteProp = RouteProp<RootStackParamList, 'CourseDetails'>;

type Review = {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  student: { _id: string; firstName: string; lastName: string; avatar?: string };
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
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmingPayment, setIsConfirmingPayment] = useState(false);
  const [isScreenLoading, setIsScreenLoading] = useState(true);
  const [instructor, setInstructor] = useState<any>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [playingLesson, setPlayingLesson] = useState<Lesson | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewsLoaded, setReviewsLoaded] = useState(false); // ✅ Track if reviews have been loaded

  // ✅ FIX: Get navigation at the top level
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
            const instructorData = await getUserById(instructorId);
            setInstructor(instructorData);
          }

          const paidStatus = await PaymentService.checkEnrollment(course._id);
          setIsEnrolled(paidStatus);

          const lessonsData = await getLessonsByCourse(course._id);
          setLessons(lessonsData);

          // setReviewsLoading(true);
          // const reviewData = await getReviewsByCourse(course._id);
          // setReviews(reviewData.reviews || []);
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

  const loadReviews = async () => {
    if (reviewsLoaded) return; // Don't reload if already loaded
    
    setReviewsLoading(true);
    try {
      console.log('🔍 Fetching reviews for course:', course._id);
      const reviewData = await getReviewsByCourse(course._id);
      console.log('✅ Reviews fetched:', reviewData);
      setReviews(reviewData.reviews || []);
      setReviewsLoaded(true);
    } catch (error) {
      console.error("❌ Error loading reviews:", error);
      Toast.show({
        type: 'error',
        text1: 'Failed to load reviews',
        text2: 'Please try again',
      });
    } finally {
      setReviewsLoading(false);
    }
  };

    // ✅ Load reviews when Reviews tab is clicked
  useEffect(() => {
    if (tab === 'Reviews') {
      loadReviews();
    }
  }, [tab]);

  // Auto-refresh enrollment status
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const paidStatus = await PaymentService.checkEnrollment(course._id);
        setIsEnrolled(paidStatus);
      } catch (err) {
        console.log("Auto-check enrollment error:", err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [course._id]);

  const handleStartChat = async () => {
    if (!instructor?._id) return;
    setIsLoading(true);
    try {
      const conversation = await createConversation(instructor._id);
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
    } catch (err) {
      console.error('Chat start failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLessonPress = (lesson: Lesson) => {
    if (isEnrolled) {
      setPlayingLesson(lesson);
    } else {
      setShowEnrollModal(true);
    }
  };

  const handleEnroll = async () => {
    setIsLoading(true);
    try {
      const result = await PaymentService.payForCourse(course._id);

      if (!result.success) {
        if (result.reason === "instructor_not_setup") {
          Toast.show({
            type: "error",
            text1: "Payment unavailable",
            text2: result.message || "Instructor has no account number set up",
          });
        } else {
          Toast.show({
            type: "error",
            text1: "Payment failed",
            text2: result.message || "Please try again.",
          });
        }
        return;
      }

      await WebBrowser.openBrowserAsync(result.link);
      setIsConfirmingPayment(true);

      const enrolled = await PaymentService.waitForEnrollment(course._id);
      setIsConfirmingPayment(false);

      if (enrolled) {
        setIsEnrolled(true);
        setShowEnrollModal(false);
        setShowSuccessModal(true);
      } else {
        Toast.show({
          type: "error",
          text1: "Payment not completed",
          text2: "Your payment was not completed or failed. Please try again.",
        });
      }
    } catch (err) {
      console.error("Payment process failed:", err);
      Toast.show({
        type: "error",
        text1: "Payment error",
        text2: "Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ FIX: Move handleWriteReview to top level
  const handleWriteReview = () => {
    try {
      const instructorId = instructor?._id || 
                          (typeof course.instructor === 'string' 
                            ? course.instructor 
                            : course.instructor?._id);

      navigation.navigate("WriteReview", {
        courseId: course._id,
        instructorId: instructorId,
      });
    } catch (error) {
      console.error('Navigation error:', error);
      Toast.show({
        type: 'error',
        text1: 'Navigation Error',
        text2: 'Unable to open review page',
      });
    }
  };

  const activeVideoUri = isEnrolled ? (playingLesson?.video || course.video) : null;

  if (isScreenLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: '#f2f2f7' }}>
      <CourseHeader />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <View className=" overflow-hidden" style={{ height: 240 }}>
          <SmartVideoPlayer source={activeVideoUri || ""} />

          {!isEnrolled && (
            <TouchableOpacity
              onPress={() => setShowEnrollModal(true)}
              className="absolute inset-0 justify-center items-center bg-black bg-opacity-50"
            >
              <MaterialIcons name="lock" size={50} color="white" />
              <Text className="text-white font-semibold mt-2">Pay to access this course</Text>
            </TouchableOpacity>
          )}

          {playingLesson && isEnrolled && (
            <TouchableOpacity
              onPress={() => setPlayingLesson(null)}
              className="absolute top-2 right-2 bg-black bg-opacity-50 px-3 py-1 rounded-full z-10"
            >
              <Text className="text-white text-xs font-medium" style={{fontFamily: 'Regular'}}>Back to Course Video</Text>
            </TouchableOpacity>
          )}
        </View>

        <View className="px-4 mt-6 bg-white py-4 rounded-lg mx-4">
  <View className="flex-row justify-between items-start">
    
    {/* LEFT SIDE */}
    <View>
      <Text className="text-2xl font-bold" style={{ fontFamily: 'SemiBold' }}>
        {course.title}
      </Text>

      <Text className="text-sm mt-1" style={{ fontFamily: 'Regular' }}>
        {moment(course.createdAt).format('MMMM D, YYYY')}
      </Text>

      <Text className="text-sm text-gray-700 mt-1" style={{ fontFamily: 'Regular' }}>
        Duration: {course.duration}
      </Text>
    </View>

    {/* PRICE BADGE ON RIGHT */}
    <View
      style={{
        backgroundColor: colors.primary,
        paddingVertical: 5,
        paddingHorizontal: 14,
        borderRadius: 30,
        alignSelf: 'center',
      }}
    >
      <Text className="text-white text-lg" style={{ fontFamily: 'Regular' }}>
        ₦{course.price}
      </Text>
    </View>

  </View>
</View>


        <View style={styles.tabContainer}>
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.tabScrollContent}
  >
    {['Lessons', 'Author', 'Description', 'Reviews'].map((t) => (
      <TouchableOpacity 
        key={t} 
        onPress={() => setTab(t as any)}
        style={[
          styles.pillTab,
          tab === t && styles.pillTabActive,
        ]}
      >
        <Text
          style={[
            styles.pillTabText,
            tab === t && styles.pillTabTextActive,
          ]}
        >
          {t}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>

        {tab === 'Lessons' && (
          <View className="px-4 pt-4">
            {lessons.length === 0 ? (
              <Text style={{fontFamily: 'Regular'}} className="text-gray-500">No lessons available.</Text>
            ) : (
              lessons.map((lesson) => (
                <View key={lesson._id} className="flex-row items-start gap-2 bg-white p-4 rounded-lg mb-4">
                  <TouchableOpacity
                    onPress={() => handleLessonPress(lesson)}
                    className="w-12 h-12 rounded-full justify-center items-center"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <MaterialIcons name="play-arrow" size={20} color="#fff" />
                  </TouchableOpacity>

                  <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800">{lesson.title}</Text>
                    <Text className="text-sm text-gray-500 mt-1">{lesson.description}</Text>
                  </View>

                  <Text className="text-sm font-bold ml-auto" style={{ color: colors.primary }}>
                    {lesson.duration}
                  </Text>
                </View>
              ))
            )}
          </View>
        )}

        {tab === 'Author' && (
          instructor ? (
            <View className="px-4 pt-4">
              <View className="bg-white p-4 rounded-lg">
                <View className="flex-row items-center">
                  <Image
                    source={{ 
                      uri: instructor.avatar || 
                           'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y' 
                    }}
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
        )}

        {tab === 'Description' && (
            <Text style={{ lineHeight: 25, fontFamily: 'Regular' }} className="px-4 mt-6 text-md text-gray-500 leading-6">
            {course.description || 'No description available.'}
          </Text>
        )}

        {tab === 'Reviews' && (
          <View className="px-4 pt-4 pb-10">
            <View className="bg-white rounded-2xl p-5 mb-5 mb-4">
              <Text className="text-xl font-bold text-gray-800 mb-2">Student Reviews</Text>

              {reviewsLoading ? (
                <ActivityIndicator size="small" color={colors.primary} />
              ) : reviews.length === 0 ? (
                <Text className="text-gray-500 text-sm mt-2">No reviews yet.</Text>
              ) : (
                <>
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

              {/* ✅ FIX: Use handleWriteReview function */}
              <TouchableOpacity
                className="rounded-full py-3 px-6 mt-2 self-start"
                style={{ backgroundColor: colors.primary }}
                onPress={handleWriteReview}
              >
                <Text className="text-white font-semibold">Write a Review</Text>
              </TouchableOpacity>
            </View>

            {!reviewsLoading &&
              reviews.map((rev) => (
                <View
                  key={rev._id}
                  className="bg-white rounded-2xl p-4 mb-4 flex-row"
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

      <View className="absolute bottom-0 left-0 right-0 flex-row p-4 bg-white items-center border-t border-gray-200" style={{ paddingBottom: 40 }}>
<TouchableOpacity
  disabled={isEnrolled}
  style={{
    flex: 1,
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: isEnrolled ? "#9CA3AF" : colors.primary, // gray-400 : purple-600
  }}
  onPress={handleEnroll}
>
  {isLoading ? (
    <ActivityIndicator size="small" color="#fff" />
  ) : (
    <>
      <Ionicons 
        name={isEnrolled ? "checkmark-circle" : "add-circle-outline"} 
        size={20} 
        color="#fff" 
        style={{ marginRight: 8 }}
      />
      <Text
        style={{
          color: "#fff",
          fontSize: 16,
          fontFamily: 'Regular',
        }}
      >
        {isEnrolled ? "Enrolled" : "Enroll Now"}
      </Text>
    </>
  )}
</TouchableOpacity>

  <TouchableOpacity 
    disabled={!isEnrolled}  // Disabled when NOT enrolled
    style={{
      flex: 1,
      borderRadius: 30,
      paddingVertical: 15,
      alignItems: "center",
      marginLeft: 8,
      backgroundColor: isEnrolled ? colors.primary : "#9CA3AF", // Enabled (purple) when enrolled, gray when not
      flexDirection: "row",
      justifyContent: "center",
      gap: 5
    }}
    onPress={handleStartChat}
  >
    <Ionicons 
      name="chatbubble-ellipses-outline" 
      size={20} 
      color={isEnrolled ? "#fff" : "#D1D5DB"} // White icon when enabled, light gray when disabled
    />
    <Text style={{ color: isEnrolled ? "#fff" : "#ddd", fontSize: 16, fontFamily: 'Regular' }}>Message me</Text>
  </TouchableOpacity>
</View>

      {isConfirmingPayment && (
        <View style={styles.overlay}>
          <View style={{ alignItems: "center" }}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={{ marginTop: 10, color: "white", fontWeight: "600" }}>
              Confirming your payment...
            </Text>
          </View>
        </View>
      )}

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
            <TouchableOpacity onPress={handleEnroll} style={styles.button}>
              <Text style={styles.buttonText}>Pay Now</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setShowEnrollModal(false)} 
              style={[styles.button, { backgroundColor: 'gray', marginTop: 10 }]}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    width: "80%",
    alignItems: "center",
  },
  title: { fontSize: 16, textAlign: "center", marginVertical: 15 },
  button: { backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  buttonText: { color: "white", fontWeight: "bold", textAlign: "center" },
  tabContainer: {
    marginTop: 20,
    marginBottom: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    width: '92%',
    alignSelf: 'center',
    borderRadius: 30
  },
  tabScrollContent: {
    paddingVertical: 10,
  },
  pillTab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
  },
  pillTabActive: {
    backgroundColor: colors.primary,
  },
  pillTabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  pillTabTextActive: {
    color: '#ffffff',
  },
});

export default CourseDetails;