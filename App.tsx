import React, { useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import Toast from 'react-native-toast-message';
import './global.css';


import { RootStackParamList } from './types';
import { registerForPushNotificationsAsync } from './notifications/registerPushToken';
import { colors } from './components/colors';
import NetworkProvider from './components/NetworkProvider';

// Screens
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreens from './screens/OnboardingScreens';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import EmailVerify from './screens/EmailVerify';
import InfoScreen from './screens/InfoScreen';
import BottomTabs from './components/BottomTabs';
import CourseDetails from './screens/CourseDetails';
import AIChatbotScreen from './screens/AIChatbotScreen';
import CommunityForumScreen from './screens/CommunityForumScreen';
import Communities from './screens/Communities';
import Playground from './screens/Playground';
import Output from './screens/OutPut';
import Canva from './screens/Canva';
import ChatScreen from './screens/ChatScreen';
import Notification from './screens/Notification';
import StoreFront from './screens/StoreFront';
import Forex from './screens/Forex';
import ComingSoon from './screens/ComingSoon';
import VideoCall from './screens/VideoCall';
import VoiceCall from './screens/VoiceCall';
import SubscriptionCover from './screens/SubscriptionCover';
import SubscriptionPlans from './screens/SubscriptionPlans';
import CoursePaymentSummary from './screens/CoursePaymentSummary';
import CategoryPage from './screens/CategoryPage';
import AllCategories from './screens/AllCategories';
import KnowledgeBaseScreen from './screens/KnowledgeBaseScreen';
import NetworkConnectivity from './screens/NetworkConnectivity';
import AllCourses from './screens/AllCourses';
import WebViewScreen from './screens/WebViewScreen';
import UpdateProfileScreen from './screens/UpdateProfileScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text } from 'react-native';
import Help from './screens/Help';
import PrivacyPolicy from './screens/PrivacyPolicy';
import Terms from './screens/Terms';
import StudyTracker from './screens/StudyTracker';
import Filter from './screens/Filter';
import Live from './screens/Live';
import Personalization from './screens/Personalization';
import PersonalizationScreen from './screens/PersonalizationScreen';
import WriteReview from './screens/WriteReview';
import ForgotPassword from './screens/ForgotPassword';
import ForgotOtpVerify from './screens/ForgotOtpVerify';
import CreateNewPassword from './screens/CreateNewPassword';
import PaymentScreen from './screens/PaymentScreen';
import PaymentSuccess from './screens/PaymentSuccess';
import PaymentFailed from './screens/PaymentFailed';
import { navigationRef } from './utils/navigationRef';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({
    Bold: require('./assets/fonts/Poppins-Bold.ttf'),
    Regular: require('./assets/fonts/Poppins-Regular.ttf'),
    Medium: require('./assets/fonts/Poppins-Medium.ttf'),
    Light: require('./assets/fonts/Poppins-Light.ttf'),
    SemiBold: require('./assets/fonts/Poppins-SemiBold.ttf'),
    ExtraBold: require('./assets/fonts/Poppins-ExtraBold.ttf'),
    ExtraLight: require('./assets/fonts/Poppins-ExtraLight.ttf'),
    Black: require('./assets/fonts/Poppins-Black.ttf'),
  });

  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | null>(null);


  useEffect(() => {
    const checkOnboardingStatus = async () => {
      const seen = await AsyncStorage.getItem('hasSeenOnboarding');
      setInitialRoute(seen === 'true' ? 'Welcome' : 'Onboarding');
    };
    checkOnboardingStatus();
  }, []);

  if (!fontsLoaded || !initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }


  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NetworkProvider>
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator
            initialRouteName={initialRoute}
            screenOptions={{
              headerStyle: { backgroundColor: colors.primary },
              headerTintColor: '#fff',
            }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding" component={OnboardingScreens} options={{ headerShown: false }} />
            <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
            <Stack.Screen name="SubscriptionCover" component={SubscriptionCover} options={{ headerShown: false }} />
            <Stack.Screen name="EmailVerify" component={EmailVerify} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Info" component={InfoScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CourseDetails" component={CourseDetails} options={{ headerShown: false }} />
            <Stack.Screen name="AIChatbotScreen" component={AIChatbotScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CommunityForumScreen" component={CommunityForumScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Communities" component={Communities} options={{ headerShown: false }} />
            <Stack.Screen name="Playground" component={Playground} options={{ headerShown: false }} />
            <Stack.Screen name="OutPut" component={Output} options={{ headerShown: false }} />
            <Stack.Screen name="Canva" component={Canva} options={{ headerShown: false }} />
            <Stack.Screen name="ChatScreen" component={ChatScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Notification" component={Notification} options={{ headerShown: false }} />
            <Stack.Screen name="Store" component={StoreFront} options={{ headerShown: false }} />
            <Stack.Screen name="Forex" component={Forex} options={{ headerShown: false }} />
            <Stack.Screen name="Comingsoon" component={ComingSoon} options={{ headerShown: false }} />
            <Stack.Screen name="VideoCall" component={VideoCall} options={{ headerShown: false }} />
            <Stack.Screen name="VoiceCall" component={VoiceCall} options={{ headerShown: false }} />
            <Stack.Screen name="SubscriptionPlans" component={SubscriptionPlans} options={{ headerShown: false }} />
            <Stack.Screen name="CoursePaymentSummary" component={CoursePaymentSummary} options={{ headerShown: false }} />
            <Stack.Screen name="CategoryPage" component={CategoryPage} options={{ headerShown: false }} />
            <Stack.Screen name="AllCategories" component={AllCategories} options={{ headerShown: false }} />
            <Stack.Screen name="KnowledgeBaseScreen" component={KnowledgeBaseScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Network" component={NetworkConnectivity} options={{ headerShown: false }} />
            <Stack.Screen name="Courses" component={AllCourses} options={{ headerShown: false }} />
            <Stack.Screen name="WebViewScreen" component={WebViewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="UpdateProfile" component={UpdateProfileScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Help" component={Help} options={{ headerShown: false }} />
            <Stack.Screen name="Privacy" component={PrivacyPolicy} options={{ headerShown: false }} />
            <Stack.Screen name="Terms" component={Terms} options={{ headerShown: false }} />
            <Stack.Screen name="StudyTracker" component={StudyTracker} options={{ headerShown: false }} />
            <Stack.Screen name="Filter" component={Filter} options={{ headerShown: false }} />
            <Stack.Screen name="Live" component={Live} options={{ headerShown: false }} />
            <Stack.Screen name="Personalization" component={Personalization} options={{ headerShown: false }} />
            <Stack.Screen name="PersonalizationScreen" component={PersonalizationScreen} options={{ headerShown: false }} />
            <Stack.Screen name="WriteReview" component={WriteReview} options={{ headerShown: false }} />
            <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ headerShown: false }} />
            <Stack.Screen name="ForgotOtpVerify" component={ForgotOtpVerify} options={{ headerShown: false }} />
            <Stack.Screen name="CreateNewPassword" component={CreateNewPassword} options={{ headerShown: false }} />
            <Stack.Screen name="PaymentScreen" component={PaymentScreen} options={{ headerShown: false }} />
            <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} options={{ headerShown: false }} />
            <Stack.Screen name="PaymentFailed" component={PaymentFailed} options={{ headerShown: false }} />

          </Stack.Navigator>
        </NavigationContainer>
        <Toast />
      </NetworkProvider>
    </GestureHandlerRootView>
  );
}

