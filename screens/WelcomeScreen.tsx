import { ActivityIndicator, Animated, Image, Text, View } from 'react-native'
import React, { useEffect, useRef } from 'react';
import "../global.css"
import { colors } from '../components/colors'
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WelcomeScreen = () => {
  const navigation = useNavigation<any>();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    // Run animations
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Delay, then check token
    const timer = setTimeout(async () => {
      const token = await AsyncStorage.getItem('auth-storage');
      if (token) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    }, 2000); // shorter delay for better UX (2s splash)

    return () => clearTimeout(timer);
  }, [navigation, opacity, translateY]);

  return (
    <View className='flex-1 items-center justify-center' style={{ backgroundColor: colors.white }}>
      <Image
        source={require('../assets/icons/logo.png')}
        className='w-3/4 h-3/4'
        resizeMode='contain'
      />
      <Text className='text-sm mb-6 px-4 rounded-full text-black'>
        Unlock your earning power, one skill at a time.
      </Text>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  )
}

export default WelcomeScreen;
