import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { updateUserProfile, fetchUserProfile } from '../api/auth.api';
import { AntDesign } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

type Avatar = { uri: string; type: string; fileName: string } | string | null;

interface UserProfileForm {
  firstName: string;
  lastName: string;
  phone: string;
  bio: string;
  specialization: string;
  avatar: Avatar;
  email: string;
}

const UpdateProfileScreen = () => {
  const [form, setForm] = useState<UserProfileForm>({
    firstName: '',
    lastName: '',
    phone: '',
    bio: '',
    specialization: '',
    avatar: null,
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [avatarChanged, setAvatarChanged] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = await fetchUserProfile();
        setForm({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          phone: user.phone || '',
          bio: user.bio || '',
          specialization: user.specialization || '',
          avatar: user.avatar || null,
          email: user.email || '',
        });
      } catch (err) {
        console.error('Failed to load profile:', err);
        Alert.alert('Error', 'Failed to load user profile');
      } finally {
        setInitializing(false);
      }
    };

    loadProfile();
  }, []);

    const pickImage = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permission Denied', 'Please allow access to your photos.');
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });

  if (!result.canceled && result.assets.length > 0) {
    const asset = result.assets[0];
    let uri = asset.uri;

    if (Platform.OS === 'android' && uri.startsWith('content://')) {
      const fileName = `avatar_${Date.now()}.jpg`;
      const newPath = (FileSystem as any).documentDirectory + fileName;

      try {
        await (FileSystem as any).copyAsync({ from: uri, to: newPath });
        uri = newPath;
      } catch (err) {
        console.error('Failed to copy image on Android:', err);
        Alert.alert('Image error', 'Failed to process selected image');
        return;
      }
    }

    setForm((prev) => ({
      ...prev,
      avatar: {
        uri,
        type: 'image/jpeg',
        fileName: asset.fileName || `avatar_${Date.now()}.jpg`,
      },
    }));

    setAvatarChanged(true);
  }
};


  const handleChange = (
    key: keyof Omit<UserProfileForm, 'avatar' | 'email'>,
    value: string
  ) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
  const avatar = form.avatar;
  console.log('Avatar being uploaded:', avatar); // 🧠 log uri, fileName, type
  try {
    setLoading(true);
    const res = await updateUserProfile(form);
    setAvatarChanged(false);

    Alert.alert('Success', res.message || 'Profile updated!', [
      {
        text: 'OK',
        onPress: () =>
          (navigation as any).navigate('Main', { screen: 'Account' }),
      },
    ]);
  } catch (err: any) {
    console.error('Update error:', err.response?.data || err.message);
    Alert.alert('Error', err?.response?.data?.message || 'Update failed');
  } finally {
    setLoading(false);
  }
};


  const avatarUri =
    typeof form.avatar === 'string'
      ? avatarChanged
        ? form.avatar
        : `${form.avatar}?t=${Date.now()}`
      : form.avatar?.uri;

  if (initializing) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#7c3aed" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView className="flex-1 px-5" keyboardShouldPersistTaps="handled">
          <View className="flex-row items-center justify-between pt-2 mb-12">
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <AntDesign name="arrow-left" size={24} />
            </TouchableOpacity>
            <Text className="text-2xl font-semibold text-gray-800">My Account</Text>
            <View className="px-4" />
          </View>

          <TouchableOpacity onPress={pickImage} className="items-center mb-6">
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} className="w-32 h-32 rounded-full" resizeMode="cover" />
            ) : (
              <View className="w-28 h-28 rounded-full bg-gray-300 justify-center items-center">
                <Text className="text-gray-600">Select Avatar</Text>
              </View>
            )}
            <Text className="mt-2 text-sm text-indigo-600 underline">Tap to change</Text>
          </TouchableOpacity>

          {[
            { label: 'First Name', value: form.firstName, key: 'firstName', editable: true },
            { label: 'Last Name', value: form.lastName, key: 'lastName', editable: true },
            { label: 'Email Address', value: form.email, key: 'email', editable: false },
            { label: 'Specialization', value: form.specialization, key: 'specialization', editable: true },
            { label: 'Phone Number', value: form.phone, key: 'phone', editable: true },
          ].map(({ label, value, key, editable }) => (
            <View key={key} className="mb-6">
              <Text className="text-gray-700 font-medium mb-1">{label}</Text>
              <TextInput
                placeholder={label}
                value={value}
                editable={editable}
                onChangeText={(text) => handleChange(key as any, text)}
                className="bg-gray-100 border border-gray-200 text-md rounded-lg px-4 py-3 text-gray-700"
              />
            </View>
          ))}

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={loading}
            className={`rounded-md py-4 items-center ${loading ? 'bg-purple-400' : 'bg-purple-600'}`}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-base font-semibold">Save Changes</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default UpdateProfileScreen;
