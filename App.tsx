// App.tsx
import React from 'react';
import { Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';     
import { colors } from './components/colors';       // your color palette
import WelcomeScreen from './screens/WelcomeScreen';
import { useFonts } from 'expo-font';
import OnboardingScreens from './screens/OnboardingScreens';
import type { RootStackParamList } from './types';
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

const Stack = createNativeStackNavigator<RootStackParamList>();
// 5. App entrypoint
export default function App() {
    const [fontsLoaded] = useFonts({
    // i want to add all my assets fonts here
    'Bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'Medium': require('./assets/fonts/Poppins-Medium.ttf'),
    'Light': require('./assets/fonts/Poppins-Light.ttf'),
    'SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
    'ExtraBold': require('./assets/fonts/Poppins-ExtraBold.ttf'),
    'ExtraLight': require('./assets/fonts/Poppins-ExtraLight.ttf'),
    'Black': require('./assets/fonts/Poppins-Black.ttf'),

  });

  if (!fontsLoaded) {
    return null; // or use <AppLoading /> if available
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle:     { backgroundColor: colors.primary },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Welcome" component={WelcomeScreen}    options={{ headerShown: false }} />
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}