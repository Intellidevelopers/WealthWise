import {  ActivityIndicator, Animated, Image, Text, View } from 'react-native'
import React, { useEffect, useRef } from 'react';
import "../global.css"
import { colors } from '../components/colors'
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {
  const navigation = useNavigation();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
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

    const timer = setTimeout(() => {
      navigation.navigate('Onboarding' as never);
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigation, opacity, translateY]);

  return (
    <View className='flex-1 items-center justify-center' style={{ backgroundColor: colors.background }}>
      <Image
        source={require('../assets/icons/logo.png')}
        className='w-3/4 h-3/4'
        resizeMode='contain'
      />
      <Text className='text-sm bg-purple-300 mb-6 px-4 rounded-full text-blue-600' style={{fontFamily: ""}}>Unlock your earning power, one skill at a time. </Text>
      <ActivityIndicator
        size="large"
        color={colors.primary}
      />
    </View>
  )
}

export default WelcomeScreen