import React, { useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import Toast from 'react-native-toast-message';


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

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: false,
//     shouldSetBadge: false,
//     shouldShowBanner: true,
//     shouldShowList: true,
//   }),
// });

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

  // const notificationListener = useRef<Notifications.Subscription | null>(null);
  // const responseListener = useRef<Notifications.Subscription | null>(null);

// useEffect(() => {
//   let isMounted = true;

//   const setupPushNotifications = async () => {
//     try {
//       const token = await registerForPushNotificationsAsync();
//       if (token && isMounted) {
//         console.log('📲 Push token:', token);
//         await saveExpoPushToken(token); // ✅ Send to backend
//       }
//     } catch (err) {
//       console.error('Failed to register push notifications:', err);
//     }
//   };

//   setupPushNotifications();

//   notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
//     Toast.show({
//       type: 'info',
//       text1: notification.request.content.title || 'Notification',
//       text2: notification.request.content.body ?? undefined,
//     });
//   });

//   responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
//     console.log('🔔 User interacted with notification:', response);
//   });

//   return () => {
//     isMounted = false;
//     if (notificationListener.current) {
//       Notifications.removeNotificationSubscription(notificationListener.current);
//     }
//     if (responseListener.current) {
//       Notifications.removeNotificationSubscription(responseListener.current);
//     }
//   };
// }, []);


  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NetworkProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: colors.primary },
              headerTintColor: '#fff',
            }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
            <Stack.Screen name="SubscriptionCover" component={SubscriptionCover} options={{ headerShown: false }} />
            <Stack.Screen name="EmailVerify" component={EmailVerify} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding" component={OnboardingScreens} options={{ headerShown: false }} />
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
          </Stack.Navigator>
        </NavigationContainer>
        <Toast />
      </NetworkProvider>
    </GestureHandlerRootView>
  );
}

