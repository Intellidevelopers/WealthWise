import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  FlatList,
} from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type OnboardingNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Onboarding'
>;

const { width, height } = Dimensions.get('window');
const DOT_SIZE = 8;
const ACTIVE_DOT_WIDTH = 26;

const slides = [
  {
    id: '1',
    title: 'Learn from Home',
    subtitle: 'Discover flexible ways to learn online',
    image: require('../assets/images/3.png'),
  },
  {
    id: '2',
    title: 'Trade Forex Like a Pro',
    subtitle: 'Stay ahead with live rates & updates',
    image: require('../assets/images/6.png'),
  },
  {
    id: '3',
    title: 'Learn to Code Smart',
    subtitle: 'Master skills that future-proof you',
    image: require('../assets/images/5.png'),
  },
  {
    id: '4',
    title: 'Design with Impact',
    subtitle: 'Create stunning visuals effortlessly',
    image: require('../assets/images/1.png'),
  },
  {
    id: '5',
    title: 'Connect with other learners',
    subtitle: 'Connect with other learners all over the world.',
    image: require('../assets/images/2.png'),
  },
  {
    id: '6',
    title: 'Work together as a Team',
    subtitle: 'Work together as a team on projects.',
    image: require('../assets/images/4.png'),
  },
];

export default function OnboardingScreens() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigation = useNavigation<OnboardingNavProp>();

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('Signup');
    }
  };

  return (
    <View className="flex-1 bg-white">
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(i) => i.id}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(idx);
        }}
        renderItem={({ item }) => (
          <View style={{ width }} className="flex-1">
            <View className="h-3/5 items-center justify-center">
              <Image
                source={item.image}
                className="w-full h-full"
                resizeMode="contain"
              />
            </View>
            <View className="h-2/5 px-8 pt-6">
              <Text
                className="text-black mb-2"
                style={{ fontFamily: 'SemiBold', fontSize: 42 }}
              >
                {item.title}
              </Text>
              <Text
                className="text-gray-400"
                style={{ fontFamily: 'Regular', fontSize: 24 }}
              >
                {item.subtitle}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Pagination & Button */}
      <View className="absolute bottom-10 w-full px-8">
        <View className="flex-row items-center justify-between">
          {/* Pagination Dots */}
          <View className="flex-row">
            {slides.map((_, i) => {
              const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
              const dotWidth = scrollX.interpolate({
                inputRange,
                outputRange: [DOT_SIZE, ACTIVE_DOT_WIDTH, DOT_SIZE],
                extrapolate: 'clamp',
              });
              const dotColor = scrollX.interpolate({
                inputRange,
                outputRange: ['#E5C0FF', '#9333ea', '#E5C0FF'],
                extrapolate: 'clamp',
              });
              return (
                <Animated.View
                  key={i}
                  style={{
                    width: dotWidth,
                    height: DOT_SIZE,
                    backgroundColor: dotColor,
                    borderRadius: DOT_SIZE / 2,
                    marginHorizontal: 4,
                  }}
                />
              );
            })}
          </View>

          {/* Next / Done Button */}
          <TouchableOpacity
            onPress={handleNext}
            className="p-4 rounded-full bg-purple-600"
            accessibilityLabel={
              currentIndex === slides.length - 1 ? 'Finish onboarding' : 'Next slide'
            }
          >
            {currentIndex === slides.length - 1 ? (
              <Ionicons name="checkmark" size={24} color="#fff" />
            ) : (
              <AntDesign name="right" size={24} color="#fff" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
