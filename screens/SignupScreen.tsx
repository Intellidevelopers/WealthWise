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
} from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
// Make sure you have set up NativeWind (https://www.nativewind.dev/) or a similar tailwind library

const SignupScreen = () => {
  const [fullName, setFullName] = useState('');
  const [email,    setEmail]    = useState('');
  const [phone,    setPhone]    = useState('');
  const [password, setPassword] = useState('');
  const [agree,    setAgree]    = useState(false);
  const navigation = useNavigation();

  return (
    <ScrollView className="flex-1 bg-white px-6 py-8">
      <Image
        source={require('../assets/icons/logo.png')}
        resizeMode="contain"
        style={{ width: 120, height: 100, marginBottom: -20, alignSelf: 'center' }}
      />

      <Text className="text-center text-3xl font-bold text-black">
        Get Started
      </Text>
      <Text className="text-center text-gray-500 mb-8" style={{ fontSize: 16, fontFamily: 'Regular' }}>
        by creating a free account.
      </Text>

      {/* Full name */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-8">
        <Ionicons name="person-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Full name"
          placeholderTextColor="#999"
          value={fullName}
          onChangeText={setFullName}
        />
      </View>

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

      {/* Phone */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-8">
        <Ionicons name="call-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Phone number"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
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

      {/* Custom Checkbox */}
      <TouchableOpacity
        activeOpacity={0.8}
        className="flex-row items-center mb-6"
        onPress={() => setAgree((prev) => !prev)}
      >
        <View
          className={`w-5 h-5 border ${
            agree ? 'bg-purple-600 border-purple-600' : 'border-gray-400'
          } items-center justify-center`}
          style={{ borderRadius: 4 }}
        >
          {agree && (
            <Ionicons name="checkmark" size={16} color="white" />
          )}
        </View>
        <Text className="ml-3 text-gray-600 flex-shrink" style={{ fontSize: 14, }}>
          By checking the box you agree to our{' '}
          <Text
            className="text-purple-600 underline text-sm"
            onPress={() => Linking.openURL('https://yourapp.com/terms')}
          >
            Terms and Conditions
          </Text>
          .
        </Text>
      </TouchableOpacity>

      <View style={{marginTop: 20, flex: 1}}>
                {/* Next Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              disabled={!agree}
              onPress={() => navigation.navigate('EmailVerify' as never)}
              className={`flex-row justify-center mb-6 rounded-lg py-4 items-center ${
                agree ? 'bg-purple-600' : 'bg-purple-600 opacity-50'
              }`}
              style={{ elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, }}
            >
              <Text className="text-white text-lg font-semibold">Signup</Text>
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
      </View>
    </ScrollView>
  );
};

export default SignupScreen;
