import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Easing,
  StyleSheet,
  Pressable,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Feather,
  MaterialIcons,
} from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HeaderComponent from '../../components/HeaderComponent';
import { deleteAccount, fetchUserProfile } from '../../api/auth.api';
import { colors } from '../../components/colors';
import { LinearGradient } from 'expo-linear-gradient';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
}

const Row = ({
  icon,
  label,
  value,
  onPress,
  danger = false,
  highlight = false,
  rightElement,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  highlight?: boolean;
  rightElement?: React.ReactNode;
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={!onPress && !!rightElement}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 20,
        backgroundColor: highlight ? colors.primary : '#fff',
        borderBottomWidth: danger ? 0 : 1,
        borderBottomColor: danger ? 'transparent' : '#e5e7eb',
      }}
    >
      <View style={{ width: 20 }}>{icon}</View>

      <Text
        style={{
          flex: 1,
          marginLeft: 12,
          color: highlight ? '#fff' : danger ? '#ef4444' : '#111827',
          fontWeight: highlight ? '600' : '400',
        }}
      >
        {label}
      </Text>

      {rightElement ? (
        rightElement
      ) : (
        <>
          {value && (
            <Text style={{ color: '#6b7280', marginRight: 8 }}>{value}</Text>
          )}
          {!highlight && (
            <MaterialIcons
              name="chevron-right"
              size={18}
              color={highlight ? '#fff' : colors.primary}
            />
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

// 🔹 Bottom Sheet with overlay
const BottomSheet = ({
  visible,
  onCancel,
  onConfirm,
  title,
  description,
  confirmColor = '#ef4444',
  confirmText = 'Confirm',
}: any) => {
  const screenHeight = Dimensions.get('window').height;
  const animation = useState(new Animated.Value(0))[0];

  useEffect(() => {
    if (visible) {
      Animated.timing(animation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }).start();
    } else {
      Animated.timing(animation, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }).start();
    }
  }, [visible]);

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [screenHeight, 0],
  });

  const overlayOpacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Semi-transparent overlay */}
      <Pressable
        style={{ flex: 1, backgroundColor: 'black', opacity: 0.5 }}
        onPress={onCancel}
      >
        <Animated.View style={{ flex: 1, opacity: overlayOpacity }} />
      </Pressable>

      {/* Bottom Sheet */}
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          transform: [{ translateY }],
          backgroundColor: '#fff',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          padding: 20,
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}
      >
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <View
            style={{
              width: 40,
              height: 5,
              backgroundColor: '#d1d5db',
              borderRadius: 3,
              marginBottom: 15,
            }}
          />
          <Ionicons name="alert-circle-outline" size={40} color={confirmColor} />
          <Text style={{ fontSize: 20, fontWeight: '700', marginTop: 10 }}>
            {title}
          </Text>
          <Text
            style={{
              color: '#6b7280',
              marginTop: 4,
              textAlign: 'center',
            }}
          >
            {description}
          </Text>
        </View>

        <TouchableOpacity
          onPress={onConfirm}
          style={{
            backgroundColor: confirmColor,
            paddingVertical: 14,
            borderRadius: 10,
            marginBottom: 12,
          }}
        >
          <Text
            style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}
          >
            {confirmText}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onCancel}
          style={{
            backgroundColor: '#e5e7eb',
            paddingVertical: 14,
            borderRadius: 10,
          }}
        >
          <Text
            style={{ color: '#111827', textAlign: 'center', fontWeight: '600' }}
          >
            Cancel
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const AccountScreen = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [logoutSheetVisible, setLogoutSheetVisible] = useState(false);
  const [deleteSheetVisible, setDeleteSheetVisible] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem('notificationsEnabled');
        if (stored !== null) setNotificationsEnabled(JSON.parse(stored));
      } catch (err) {
        console.error('Failed to load notification setting:', err);
      }
    })();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const loadProfile = async () => {
        try {
          const user = await fetchUserProfile();
          setProfile({
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            email: user.email || '',
            avatar: user.avatar || '',
          });
        } catch (err) {
          console.error('Failed to fetch user profile:', err);
        }
      };
      loadProfile();
    }, [])
  );

  const toggleNotifications = async (value: boolean) => {
    setNotificationsEnabled(value);
    try {
      await AsyncStorage.setItem('notificationsEnabled', JSON.stringify(value));
    } catch (err) {
      console.error('Failed to save notification setting:', err);
    }
  };

  if (!profile) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <HeaderComponent title="My Profile" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16 }}
      >
        {/* Avatar Section */}
        <View
          className="items-center mb-6 bg-white"
          style={{ paddingVertical: 20 }}
        >
          <View className="relative">
            {profile.avatar ? (
              <LinearGradient
                colors={['#1775d3ff', '#b5fa8bff', '#5c16ffff', '#fa8b8bff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 128,
                  height: 128,
                  borderRadius: 64,
                  padding: 2,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image
                  source={{ uri: profile.avatar }}
                  className="w-32 h-32 rounded-full"
                  resizeMode="cover"
                  style={{ backgroundColor: '#fff' }}
                />
              </LinearGradient>
            ) : (
              <View className="w-24 h-24 rounded-full bg-gray-300 justify-center items-center">
                <Text className="text-xl text-black font-bold">
                  {profile.firstName?.[0]}
                  {profile.lastName?.[0]}
                </Text>
              </View>
            )}
          </View>

          <Text className="mt-3 text-2xl font-bold text-gray-800">
            {profile.firstName} {profile.lastName}
          </Text>
          <Text className="text-sm text-gray-500">{profile.email}</Text>
        </View>

        <Text className="px-4 text-lg mb-2 text-gray-500 font-semibold">
          Settings
        </Text>

        <Row
          icon={<MaterialIcons name="person" size={18} color="#4b5563" />}
          label="Edit Profile"
          onPress={() => navigation.navigate('UpdateProfile' as never)}
        />

        <Row
          icon={<MaterialIcons name="description" size={18} color="#4b5563" />}
          label="Terms of Service"
          onPress={() => navigation.navigate('Terms' as never)}
        />

        <Row
          icon={
            <MaterialCommunityIcons
              name="shield-lock-outline"
              size={18}
              color="#4b5563"
            />
          }
          label="Privacy Policy"
          onPress={() => navigation.navigate('Privacy' as never)}
        />

        <Row
          icon={<MaterialIcons name="help-outline" size={18} color="#4b5563" />}
          label="Help"
          onPress={() => navigation.navigate('Help' as never)}
        />

        <Row
          icon={<MaterialCommunityIcons name="crown-outline" size={18} color="#fff" />}
          label="My Personalization"
          highlight
          onPress={() => navigation.navigate('PersonalizationScreen' as never)}
        />

        <Row
          icon={<Feather name="trash-2" size={18} color="#ef4444" />}
          label="Delete Account"
          danger
          onPress={() => setDeleteSheetVisible(true)}
        />

        <Row
          icon={<MaterialIcons name="logout" size={18} color="#ef4444" />}
          label="Logout"
          danger
          onPress={() => setLogoutSheetVisible(true)}
        />

        <Text className="text-center text-xs text-gray-500 mt-6">
          v1.0.0 • WealthWise LMS
        </Text>
      </ScrollView>

      {/* 🔹 Logout Bottom Sheet */}
      <BottomSheet
        visible={logoutSheetVisible}
        onCancel={() => setLogoutSheetVisible(false)}
        onConfirm={async () => {
          setLogoutSheetVisible(false);
          try {
            await AsyncStorage.removeItem('token');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' as never }],
            });
          } catch (err) {
            console.error('Logout failed:', err);
          }
        }}
        title="Logout?"
        description="Are you sure you want to log out from your account?"
        confirmColor="#ef4444"
        confirmText="Yes, Logout"
      />

      {/* 🔹 Delete Account Bottom Sheet */}
      <BottomSheet
        visible={deleteSheetVisible}
        onCancel={() => setDeleteSheetVisible(false)}
        onConfirm={async () => {
          setDeleteSheetVisible(false);
          try {
            await deleteAccount();
            await AsyncStorage.removeItem('auth-storage');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' as never }],
            });
          } catch (err) {
            console.error('Delete failed:', err);
          }
        }}
        title="Delete Account?"
        description="This action is permanent. Do you really want to delete your account?"
        confirmColor="#ef4444"
        confirmText="Yes, Delete"
      />
    </View>
  );
};

export default AccountScreen;
