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
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import axios from 'axios';

type RootStackParamList = {
  CreateNewPassword: { email: string };
  Login: undefined;
};

const CreateNewPassword = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'CreateNewPassword'>>();
  const { email } = route.params;

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const canSubmit = newPassword.trim() && confirmPassword.trim();

  const handleCreatePassword = async () => {
    if (!email || !newPassword || !confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'All fields are required',
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'Passwords do not match',
      });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`https://wealthwise-api-k2g8.onrender.com/api/auth/student/create-password`, {
        email,
        newPassword,
        confirmPassword,
      });

      Toast.show({
        type: 'success',
        text1: 'Password Reset Successful',
        text2: 'You can now log in.',
      });

      // ✅ Navigate to Login
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' as never }],
      });
    } catch (error: any) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Failed to reset password.';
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
      <View className="flex-row items-center justify-between">
        <Image
          source={require('../assets/icons/logo.png')}
          resizeMode="contain"
          style={{ width: 120, height: 100 }}
        />
        <TouchableOpacity
          className="bg-gray-100 py-2 w-32 items-center rounded-full"
          onPress={() => navigation.navigate('Login' as never)}
        >
          <Text className="font-semibold">Back to Login</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-3xl font-bold text-black mt-2">Create New Password</Text>
      <Text className="text-gray-500 mb-8" style={{ fontSize: 16 }}>
        Set a strong new password for <Text className="text-purple-600">{email}</Text>
      </Text>

      {/* New Password */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-6">
        <MaterialIcons name="lock-outline" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="New Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={newPassword}
          onChangeText={setNewPassword}
        />
      </View>

      {/* Confirm Password */}
      <View className="flex-row items-center bg-gray-100 rounded-lg px-4 mb-6">
        <MaterialIcons name="lock" size={20} color="#999" />
        <TextInput
          className="flex-1 h-14 ml-3 text-base text-black"
          placeholder="Confirm Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      </View>

      {/* Reset Password Button */}
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={!canSubmit || loading}
        onPress={handleCreatePassword}
        className={`flex-row justify-center rounded-lg py-4 items-center ${
          canSubmit ? 'bg-purple-600' : 'bg-purple-600 opacity-50'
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
          <Text className="text-white text-lg font-semibold">Save Password</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default CreateNewPassword;
