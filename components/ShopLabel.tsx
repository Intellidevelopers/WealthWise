import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from './colors';

const LMSBannerLabel = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Left Section: Texts */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Learn Anytime, Anywhere</Text>
          <Text style={styles.subtitle}>
            Explore premium courses from expert instructors and grow your skills today.
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Courses')}
            activeOpacity={0.8}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Explore Courses</Text>
          </TouchableOpacity>
        </View>

        {/* Right Section: Illustration */}
        <Image
          source={require('../assets/plus.png')} // 👈 replace with your LMS ad image
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

export default LMSBannerLabel;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary, // purple accent for education
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  textContainer: {
    flex: 1.2,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 6,
    fontFamily: 'Poppins-SemiBold',
  },
  subtitle: {
    color: '#E9E9E9',
    fontSize: 14,
    marginBottom: 12,
    fontFamily: 'Poppins-Regular',
  },
  button: {
    backgroundColor: '#FACC15', // yellow CTA button
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#1E1E1E',
    fontWeight: '600',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
  },
  image: {
    flex: 1,
    height: 100,
    marginLeft: 8,
  },
});
