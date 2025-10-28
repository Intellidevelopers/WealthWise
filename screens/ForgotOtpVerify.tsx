import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

type RootStackParamList = {
  EmailVerify: { email: string };
  Login: undefined;
  Personalization: undefined;
  CreateNewPassword: { email: string };
};

const ForgotOtpVerify = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'EmailVerify'>>();
  const { email } = route.params;
  const inputsRef = useRef<Array<TextInput | null>>([]);

  // ✅ Handle OTP Verification
  const verifyOtp = async () => {
    const otpCode = code.join('');
    if (otpCode.length !== 6) {
      Toast.show({ type: 'error', text1: 'Invalid OTP', text2: 'Enter all 6 digits' });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`https://wealthwise-api-k2g8.onrender.com/api/auth/student/verify-otp`, {
        email,
        otp: otpCode,
      });

      Toast.show({
        type: 'success',
        text1: 'OTP Verified',
        text2: 'Proceed to create a new password',
      });

      navigation.reset({
        index: 0,
        routes: [{ name: 'CreateNewPassword' as never, params: { email } as never }],
      });
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Verification failed';
      Toast.show({ type: 'error', text1: 'Error', text2: message });
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle Resend OTP
  const resendOtp = async () => {
    if (timer > 0) return; // prevent spam
    try {
      setResending(true);
      const res = await axios.post(`https://wealthwise-api-k2g8.onrender.com/api/auth/student/resend-otp`, {
        email,
      });

      Toast.show({
        type: 'success',
        text1: 'OTP Sent',
        text2: 'A new code has been sent to your email',
      });
      setTimer(30);
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Failed to resend OTP';
      Toast.show({ type: 'error', text1: 'Error', text2: message });
    } finally {
      setResending(false);
    }
  };

  // ✅ Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (text: string, index: number) => {
    if (!/^\d?$/.test(text)) return;
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    if (text && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (code[index] === '') {
        if (index > 0) {
          inputsRef.current[index - 1]?.focus();
          const newCode = [...code];
          newCode[index - 1] = '';
          setCode(newCode);
        }
      } else {
        const newCode = [...code];
        newCode[index] = '';
        setCode(newCode);
      }
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-white px-6 pt-16"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <Text className="text-3xl text-black mb-2 mt-4" style={{ fontFamily: 'Bold' }}>
        Almost there
      </Text>
      <Text className="text-base text-gray-600 mb-12" style={{ fontFamily: 'Regular' }}>
        Please enter the 6-digit code sent to{' '}
        <Text className="text-purple-500 font-medium">{email}</Text>
      </Text>

      {/* OTP Inputs */}
      <View className="flex-row justify-between mb-12">
        {code.map((value, index) => (
          <TextInput
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            className="w-14 h-14 bg-gray-200 rounded-md text-center text-lg"
            keyboardType="number-pad"
            maxLength={1}
            value={value}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            autoFocus={index === 0}
            style={{ fontFamily: 'Bold' }}
          />
        ))}
      </View>

      {/* Verify Button */}
      <TouchableOpacity
        disabled={loading}
        onPress={verifyOtp}
        className={`rounded-xl py-4 items-center mb-6 ${
          loading ? 'bg-purple-400' : 'bg-purple-600'
        }`}
      >
        {loading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text className="text-white text-2xl">Verify</Text>
        )}
      </TouchableOpacity>

      {/* Resend Section */}
      <View className="items-center mt-6">
        <Text className="text-lg text-gray-700">
          Didn’t receive any code?{' '}
          <Text
            onPress={resendOtp}
            className={`font-medium ${
              timer > 0 ? 'text-gray-400' : 'text-black'
            }`}
          >
            {resending ? 'Sending...' : 'Resend Again'}
          </Text>
        </Text>
        <Text className="text-md text-gray-400 mt-1">
          Request new code in 00:{timer < 10 ? `0${timer}` : timer}s
        </Text>
      </View>

      {/* Back */}
      <TouchableOpacity
        className="w-16 h-16 bg-black rounded-full justify-center items-center"
        onPress={() => navigation.goBack()}
        style={{ marginTop: 'auto', marginBottom: 70 }}
      >
        <AntDesign name="left" color="white" size={18} />
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ForgotOtpVerify;
