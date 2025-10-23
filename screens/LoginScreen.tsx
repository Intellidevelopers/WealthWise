import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import useAuthStore from '../store/auth.store';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // adjust path to your type definitions
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const setAuthData = useAuthStore((state) => state.setAuthData);
  const [loading, setLoading] = useState(false);

  const canLogin = email.trim().length > 0 && password.trim().length > 0;

const handleLogin = async () => {
  setLoading(true);
  try {
    const res = await axios.post(`https://wealthwise-api-k2g8.onrender.com/api/auth/login`, {
      email,
      password,
      role: 'student',
    });

    const { token, user } = res.data;

    // ✅ Save token & user to AsyncStorage
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));

    // ✅ Also update Zustand (if you’re syncing)
    setAuthData(user, token);

    Toast.show({
      type: 'success',
      text1: 'Login Successful',
      text2: `Welcome back, ${user.firstName}`,
    });

    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }], // reset stack so user can’t go back to login
    });

  } catch (error: any) {
    const msg =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      'Login failed. Please try again.';

    Toast.show({
      type: 'error',
      text1: 'Login Failed',
      text2: msg,
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <ScrollView className="flex-1 bg-white px-6 py-8">
      <Image
        source={require('../assets/icons/logo.png')}
        resizeMode="contain"
        style={{ width: 120, height: 100, marginBottom: -20, alignSelf: 'center' }}
      />

      <Text className="text-center text-3xl font-bold text-black">Welcome Back</Text>
      <Text className="text-center text-gray-500 mb-8" style={{ fontSize: 16 }}>
        Sign in to your account.
      </Text>

      {/* Email */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-8">
        <MaterialIcons name="mail-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Valid email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-6">
        <MaterialIcons name="lock" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {/* Login Button */}
      <View style={{ marginTop: 20, flex: 1 }}>
       <TouchableOpacity
        activeOpacity={0.8}
        disabled={!canLogin || loading}
        onPress={handleLogin}
        className={`flex-row justify-center mb-6 rounded-lg py-4 items-center ${
          canLogin ? 'bg-purple-600' : 'bg-purple-600 opacity-50'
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
          <Text className="text-white text-lg font-semibold">Login</Text>
        )}
      </TouchableOpacity>


        {/* Footer */}
        <View className="flex-row justify-center">
          <Text className="text-lg text-gray-600">Don't have an account? </Text>
          <Text
            className="text-purple-600 text-lg font-medium"
            onPress={() => navigation.navigate('Signup' as never)}
          >
            Sign Up
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default LoginScreen;
