// LoginScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  Linking,
  ScrollView,
} from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
// Make sure you have set up NativeWind (https://www.nativewind.dev/) or a similar tailwind library

const LoginScreen = () => {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

    // only enable when both fields have content
  const canLogin = email.trim().length > 0 && password.trim().length > 0;

  return (
    <ScrollView className="flex-1 bg-white px-6 py-8">
      <Image
        source={require('../assets/icons/logo.png')}
        resizeMode="contain"
        style={{ width: 120, height: 100, marginBottom: -20, alignSelf: 'center' }}
      />

      <Text className="text-center text-3xl font-bold text-black">
        Welcome Back
      </Text>
      <Text className="text-center text-gray-500 mb-8" style={{ fontSize: 16, fontFamily: 'Regular' }}>
        by signing in your account.
      </Text>

      {/* Email */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-8">
        <Ionicons name="mail-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Valid email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-6">
        <Ionicons name="lock-closed-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Strong Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {/* Next Button */}
      <View style={{ marginTop: 20, flex: 1 }}>
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!canLogin}
          onPress={() => navigation.navigate('SubscriptionCover' as never)}
          className={`flex-row justify-center mb-6 rounded-lg py-4 items-center ${
            canLogin ? 'bg-purple-600' : 'bg-purple-600 opacity-50'
          }`}
        >
          <Text className="text-white text-lg font-semibold">Login</Text>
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
