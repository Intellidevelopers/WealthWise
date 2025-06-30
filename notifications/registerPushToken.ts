// notifications/registerPushToken.ts

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform, Alert } from 'react-native';

export async function registerForPushNotificationsAsync(): Promise<string | null> {
  try {
    // ✅ Must run on a physical device
    if (!Device.isDevice) {
      Alert.alert('Push Notification', 'Must use a physical device to receive push notifications.');
      return null;
    }

    // ✅ Request permission
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.warn('❌ Notification permission not granted');
      return null;
    }

    // ✅ Get Expo Push Token
    const tokenData = await Notifications.getExpoPushTokenAsync();
    const token = tokenData.data;

    console.log('📲 Expo Push Token:', token);

    // ✅ Android specific config
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return token;
  } catch (error) {
    console.error('🔥 Error registering for push notifications:', error);
    return null;
  }
}
