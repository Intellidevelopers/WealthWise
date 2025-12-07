import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import Toast from 'react-native-toast-message';
import './global.css';

import { RootStackParamList } from './types';
import { colors } from './components/colors';
import NetworkProvider from './components/NetworkProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { View, Text, Alert } from 'react-native';
import { navigationRef } from './utils/navigationRef';
import { logAnalyticsEvent } from './utils/firebase';

// Screens...
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreens from './screens/OnboardingScreens';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import EmailVerify from './screens/EmailVerify';
import BottomTabs from './components/BottomTabs';
import CourseDetails from './screens/CourseDetails';
import ChatScreen from './screens/ChatScreen';
import Notification from './screens/Notification';
import ComingSoon from './screens/ComingSoon';
import CoursePaymentSummary from './screens/CoursePaymentSummary';
import CategoryPage from './screens/CategoryPage';
import AllCategories from './screens/AllCategories';
import NetworkConnectivity from './screens/NetworkConnectivity';
import AllCourses from './screens/AllCourses';
import WebViewScreen from './screens/WebViewScreen';
import UpdateProfileScreen from './screens/UpdateProfileScreen';
import Help from './screens/Help';
import PrivacyPolicy from './screens/PrivacyPolicy';
import Terms from './screens/Terms';
import Filter from './screens/Filter';
import Personalization from './screens/Personalization';
import PersonalizationScreen from './screens/PersonalizationScreen';
import WriteReview from './screens/WriteReview';
import ForgotPassword from './screens/ForgotPassword';
import ForgotOtpVerify from './screens/ForgotOtpVerify';
import CreateNewPassword from './screens/CreateNewPassword';
import PaymentScreen from './screens/PaymentScreen';
import PaymentSuccess from './screens/PaymentSuccess';
import PaymentFailed from './screens/PaymentFailed';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  // -----------------------------
  // LOAD FONTS FIRST
  // -----------------------------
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

  // -----------------------------
  // ONBOARDING ROUTE
  // -----------------------------
  const [initialRoute, setInitialRoute] =
    useState<keyof RootStackParamList | null>(null);

  // -----------------------------
  // APP START ANALYTICS
  // -----------------------------
  useEffect(() => {
    logAnalyticsEvent('app_start');
  }, []);

  // -----------------------------
  // REMOVE DEBUG LOGS IN PRODUCTION
  // -----------------------------
  if (!__DEV__) {
    console.log = () => {};
    console.warn = () => {};
    console.error = () => {};
  }

  // -----------------------------
  // DETECT ONBOARDING
  // -----------------------------
  useEffect(() => {
    const check = async () => {
      const seen = await AsyncStorage.getItem('hasSeenOnboarding');
      setInitialRoute(seen === 'true' ? 'Welcome' : 'Onboarding');
    };
    check();
  }, []);

  // -----------------------------
  // LOCATION PERMISSION
  // -----------------------------
useEffect(() => {
  const requestLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'We need your location to show nearby courses and events.'
        );
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });

      console.log('User location:', loc.coords);
    } catch (error: any) {
      console.error('Location error:', error);
      Alert.alert(
        'Location Error',
        'Unable to get your location. Make sure location services are enabled on your device.'
      );
    }
  };

  requestLocation();
}, []);


  // -----------------------------
  // BLOCK RENDER UNTIL READY
  // -----------------------------
  if (!fontsLoaded || !initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // -----------------------------
  // MAIN APP RENDER
  // -----------------------------
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NetworkProvider>
        <NavigationContainer
          ref={navigationRef}
          onReady={() => {
            const route = navigationRef.getCurrentRoute();
            if (route) {
              logAnalyticsEvent('screen_view', {
                screen_name: route.name,
              });
            }
          }}
          onStateChange={() => {
            const route = navigationRef.getCurrentRoute();
            if (route) {
              logAnalyticsEvent('screen_view', {
                screen_name: route.name,
              });
            }
          }}
        >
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
            <Stack.Screen name="EmailVerify" component={EmailVerify} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CourseDetails" component={CourseDetails} options={{ headerShown: false }} />
            <Stack.Screen name="ChatScreen" component={ChatScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Notification" component={Notification} options={{ headerShown: false }} />
            <Stack.Screen name="Comingsoon" component={ComingSoon} options={{ headerShown: false }} />
            <Stack.Screen name="CoursePaymentSummary" component={CoursePaymentSummary} options={{ headerShown: false }} />
            <Stack.Screen name="CategoryPage" component={CategoryPage} options={{ headerShown: false }} />
            <Stack.Screen name="AllCategories" component={AllCategories} options={{ headerShown: false }} />
            <Stack.Screen name="Network" component={NetworkConnectivity} options={{ headerShown: false }} />
            <Stack.Screen name="Courses" component={AllCourses} options={{ headerShown: false }} />
            <Stack.Screen name="WebViewScreen" component={WebViewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="UpdateProfile" component={UpdateProfileScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Help" component={Help} options={{ headerShown: false }} />
            <Stack.Screen name="Privacy" component={PrivacyPolicy} options={{ headerShown: false }} />
            <Stack.Screen name="Terms" component={Terms} options={{ headerShown: false }} />
            <Stack.Screen name="Filter" component={Filter} options={{ headerShown: false }} />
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
