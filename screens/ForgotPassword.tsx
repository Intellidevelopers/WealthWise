import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // adjust import path

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // ✅ Email validation regex
  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
  };

  const handleSendCode = async () => {
    if (!isValidEmail(email)) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Email',
        text2: 'Please enter a valid email address.',
      });
      return;
    }

    setLoading(true);
    try {
      // Replace with your API endpoint for password reset
      const res = await axios.post(`https://wealthwise-api-k2g8.onrender.com/api/auth/student/request-otp`, {
        email,
      });

      Toast.show({
        type: 'success',
        text1: 'Code Sent',
        text2: res.data?.message || 'A reset code has been sent to your email.',
      });

      // ✅ Optionally navigate to reset code screen
      navigation.navigate('ForgotOtpVerify', { email } as never);
    } catch (error: any) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to send reset code. Please try again.';

      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: msg,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white px-6 py-8">
      {/* Header */}
      <View className="flex-row items-center justify-between">
        <Image
          source={require('../assets/icons/logo-light.png')}
          resizeMode="contain"
          style={{ width: 120, height: 100 }}
        />
        <TouchableOpacity
          className="bg-gray-100 py-2 w-40 items-center rounded-full"
          onPress={() => navigation.navigate('Login' as never)}
        >
          <Text className="font-semibold">Sign in instead</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text className="text-start text-3xl font-bold text-black">Forgot Password?</Text>
      <Text className="text-start text-gray-500 mb-8" style={{ fontSize: 16 }}>
        Enter your registered email to reset your password.
      </Text>

      {/* Email Input */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-8">
        <MaterialIcons name="mail-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Enter your email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Send Code Button */}
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={!email || loading}
        onPress={handleSendCode}
        className={`flex-row justify-center mb-6 rounded-lg py-4 items-center ${
          isValidEmail(email) ? 'bg-purple-600' : 'bg-purple-600 opacity-50'
        }`}
        style={{
          elevation: 2,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white text-lg font-semibold">Send Code</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ForgotPassword;
