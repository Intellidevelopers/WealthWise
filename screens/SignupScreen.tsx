// SignupScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  Linking,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { signup } from '../api/auth.api';
import Toast from 'react-native-toast-message';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

const SignupScreen = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName,  setLastName]  = useState('');
  const [email,     setEmail]     = useState('');
  const [phone,     setPhone]     = useState('');
  const [password,  setPassword]  = useState('');
  const [agree,     setAgree]     = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [loading, setLoading] = useState(false);

const handleSignup = async () => {
  // ✅ Basic validations
  if (!firstName.trim()) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'First name is required' });
    return;
  }

  if (!lastName.trim()) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'Last name is required' });
    return;
  }

  if (!email.trim()) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'Email is required' });
    return;
  }

  // ✅ Email regex validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'Please enter a valid email' });
    return;
  }

  if (!phone.trim()) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'Phone number is required' });
    return;
  }

  if (!password.trim()) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'Password is required' });
    return;
  }

  if (password.length < 6) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'Password must be at least 6 characters' });
    return;
  }

  if (!agree) {
    Toast.show({ type: 'error', text1: 'Error', text2: 'You must agree to the terms' });
    return;
  }

  // ✅ Proceed only if all validations pass
  setLoading(true);
  try {
    const payload = {
      firstName,
      lastName,
      email,
      phone,
      password,
      role: 'student',
    };

    const res = await signup(payload);

    if (res?.userId) {
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: res.message,
      });
      navigation.navigate('EmailVerify', { email });
    } else {
      throw new Error(res?.message || 'Signup failed');
    }
  } catch (error) {
    let message = 'Signup failed';
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { message?: string } } };
      message = err.response?.data?.message || message;
    } else if (error instanceof Error) {
      message = error.message;
    }

    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: message,
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          className="flex-1 px-6 py-8"
          keyboardShouldPersistTaps="handled"
        >
          <Image
            source={require('../assets/icons/logo.png')}
            resizeMode="contain"
            style={{
              width: 120,
              height: 100,
              marginBottom: -20,
              alignSelf: 'center',
            }}
          />

          <Text className="text-center text-3xl font-bold text-black">
            Get Started
          </Text>
          <Text className="text-center text-gray-500 mb-8 text-base font-normal">
            by creating a free account.
          </Text>

          {/* Inputs */}
          {([
            {
              placeholder: 'First name',
              value: firstName,
              onChangeText: setFirstName,
              icon: 'person-outline'
            },
            {
              placeholder: 'Last name',
              value: lastName,
              onChangeText: setLastName,
              icon: 'person-outline'
            },
            {
              placeholder: 'Valid email',
              value: email,
              onChangeText: setEmail,
              icon: 'mail-outline',
              keyboardType: 'email-address' as import('react-native').KeyboardTypeOptions
            },
            {
              placeholder: 'Phone number',
              value: phone,
              onChangeText: setPhone,
              icon: 'call-outline',
              keyboardType: 'phone-pad' as import('react-native').KeyboardTypeOptions
            },
            {
              placeholder: 'Strong Password',
              value: password,
              onChangeText: setPassword,
              icon: 'lock-closed-outline',
              secureTextEntry: true
            }
          ]).map((field, idx) => (
            <View key={idx} className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-6">
              <Ionicons name={field.icon as any} size={20} color="#999" />
              <TextInput
                className="flex-1 h-14 ml-3 text-base text-black"
                placeholder={field.placeholder}
                placeholderTextColor="#999"
                value={field.value}
                onChangeText={field.onChangeText}
                keyboardType={field.keyboardType}
                secureTextEntry={field.secureTextEntry}
              />
            </View>
          ))}

          {/* Terms Checkbox */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="flex-row items-center mb-6"
            onPress={() => setAgree(prev => !prev)}
          >
            <View
              className={`w-5 h-5 border ${
                agree ? 'bg-purple-600 border-purple-600' : 'border-gray-400'
              } items-center justify-center`}
              style={{ borderRadius: 4 }}
            >
              {agree && <Ionicons name="checkmark" size={16} color="white" />}
            </View>
            <Text className="ml-3 text-gray-600 text-sm flex-shrink">
              By checking the box you agree to our{' '}
              <Text
                className="text-purple-600 underline"
                onPress={() => Linking.openURL('https://yourapp.com/terms')}
              >
                Terms and Conditions
              </Text>
              .
            </Text>
          </TouchableOpacity>

          {/* Submit Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            disabled={!agree || loading}
            onPress={handleSignup}
            className={`flex-row justify-center mb-6 rounded-lg py-4 items-center ${
              agree ? 'bg-purple-600' : 'bg-purple-600 opacity-50'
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
              <Text className="text-white text-lg font-semibold">Signup</Text>
            )}
          </TouchableOpacity>

          {/* Footer */}
          <View className="flex-row justify-center">
            <Text className="text-lg text-gray-600">Already a member? </Text>
            <Text
              className="text-purple-600 text-lg font-medium"
              onPress={() => navigation.navigate('Login' as never)}
            >
              Log In
            </Text>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default SignupScreen;
