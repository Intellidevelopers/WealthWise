import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Feather,
  MaterialIcons,
} from '@expo/vector-icons';
import { useNavigation, useFocusEffect, useTheme } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HeaderComponent from '../../components/HeaderComponent';
import { deleteAccount, fetchUserProfile } from '../../api/auth.api';
import { colors } from '../../components/colors';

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
      disabled={!onPress && !!rightElement} // prevent press when using a Switch
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 20,
        backgroundColor: highlight ? colors.primary : '#fff',
        borderBottomWidth: danger ? 0 : 1,
        borderBottomColor: danger ? 'transparent' : '#e5e7eb', // gray-200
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

      {/* ✅ Right element (like Switch) */}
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



const AccountScreen = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const navigation = useNavigation();

  // ✅ Load notification preference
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

  // ✅ Fetch user profile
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
          Alert.alert('Error', 'Could not load profile data');
        }
      };
      loadProfile();
    }, [])
  );

  // ✅ Toggle notifications
  const toggleNotifications = async (value: boolean) => {
    setNotificationsEnabled(value);
    try {
      await AsyncStorage.setItem('notificationsEnabled', JSON.stringify(value));
    } catch (err) {
      console.error('Failed to save notification setting:', err);
    }
  };

  // ✅ Logout
  const confirmLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('token');
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' as never }],
              });
            } catch (err) {
              console.error('Logout failed:', err);
              Alert.alert('Error', 'Failed to log out. Please try again.');
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  // ✅ Delete account
  const confirmDelete = () => {
    Alert.alert(
      'Delete Account',
      'This action is permanent. Do you really want to delete your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await deleteAccount();
              await AsyncStorage.removeItem('auth-storage');
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' as never }],
              });
              Alert.alert(
                'Account Deleted',
                'Your account has been removed successfully.'
              );
            } catch (err: any) {
              Alert.alert(
                'Error',
                err.response?.data?.message ||
                  'Failed to delete account. Please try again.'
              );
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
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
        {/* Avatar + Info */}
        <View
          className="items-center mb-6 bg-white"
          style={{ paddingVertical: 20 }}
        >
          <View className="relative">
            {profile.avatar ? (
              <Image
                source={{ uri: profile.avatar }}
                className="w-24 h-24 rounded-full"
                resizeMode="cover"
              />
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

        <Text className="px-4 text-lg mb-2 text-gray-500 font-semibold">Settings</Text>
        {/* Settings Rows */}
        <Row
          icon={<MaterialIcons name="person" size={18} color="#4b5563" />}
          label="Edit Profile"
          onPress={() => navigation.navigate('UpdateProfile' as never)}
        />

        {/* ✅ Notifications with Switch */}
        {/* <Row
          icon={<MaterialIcons name="notifications-none" size={20} color="#4b5563" />}
          label="Notifications"
          rightElement={
            <Switch
              value={notificationsEnabled}
              onValueChange={toggleNotifications}
              thumbColor={notificationsEnabled ? colors.primary : '#f4f3f4'}
              trackColor={{ false: '#767577', true: '#c4b5fd' }}
            />
          }
        /> */}

        <Row
          icon={<MaterialIcons name="description" size={18} color="#4b5563" />}
          label="Terms of Service"
          onPress={() => navigation.navigate('Terms' as never)}
        />
        <Row
          icon={<MaterialCommunityIcons name="shield-lock-outline" size={18} color="#4b5563" />}
          label="Privacy Policy"
          onPress={() => navigation.navigate('Privacy' as never)}
        />
        <Row
          icon={<MaterialIcons name="help-outline" size={18} color="#4b5563" />}
          label="Help"
          onPress={() => navigation.navigate('Help' as never)}
        />

        {/* Highlight Row */}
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
          onPress={confirmDelete}
        />

        <Row
          icon={<MaterialIcons name="logout" size={18} color="#ef4444" />}
          label="Logout"
          danger
          onPress={confirmLogout}
        />

        <Text className="text-center text-xs text-gray-500 mt-6">
          v1.0.0 • WealthWise LMS
        </Text>
      </ScrollView>
    </View>
  );
};

export default AccountScreen;
