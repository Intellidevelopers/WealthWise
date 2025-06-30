import React, { useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { SafeAreaView } from 'react-native-safe-area-context';

type WebViewRouteProp = RouteProp<RootStackParamList, 'WebViewScreen'>;

const WebViewScreen = () => {
  const route = useRoute<WebViewRouteProp>();
  const {
    url,
    courseId,
    userEmail,
    userFullName,
    customizationTitle = 'WealthWise Course Payment',
  } = route.params as any;

  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

const handlePaymentSuccess = (courseId: string) => {
  console.log(`Payment successful for ${userFullName} (${userEmail})`);

  // You should fetch or pass the full course object here.
  // For now, using placeholder values for required fields.
  const course = {
    id: courseId,
    _id: courseId,
    title: '', // TODO: Replace with actual title
    description: '', // TODO: Replace with actual description
    duration: '', // TODO: Replace with actual duration
    price: 0, // TODO: Replace with actual price
    instructor: {
      _id: '', // TODO: Replace with actual instructor _id
      firstName: '', // TODO: Replace with actual instructor firstName
      lastName: '', // TODO: Replace with actual instructor lastName
      email: '', // TODO: Replace with actual instructor email
    }, // TODO: Replace with actual instructor object
    image: '', // TODO: Replace with actual image
    category: '', // TODO: Replace with actual category
    thumbnail: '', // TODO: Replace with actual thumbnail
    createdAt: '', // TODO: Replace with actual createdAt (ISO string)
    updatedAt: '', // TODO: Replace with actual updatedAt (ISO string)
    // Add any other required fields from the Course type
  };

  navigation.navigate('CourseDetails', {
    course,
    courseId,
    isPaid: true,
  });
};


  const handleNavigationStateChange = (navState: any) => {
    if (navState.url.includes('CourseDetails')) {
      handlePaymentSuccess(courseId);
    }

    if (navState.url.includes('payment/failed')) {
      navigation.goBack();
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Header section above WebView */}
      <View style={styles.header}>
        <Text style={styles.title}>{customizationTitle}</Text>
        <Text style={styles.email}>{userEmail}</Text>
      </View>

      <WebView
        source={{ uri: url }}
        onNavigationStateChange={handleNavigationStateChange}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
      />

      {loading && <ActivityIndicator size="large" style={styles.loader} />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  email: {
    color: 'gray',
    marginTop: 4,
  },
  amount: {
    color: 'green',
    fontWeight: '600',
    marginTop: 2,
  },
  loader: {
    position: 'absolute',
    alignSelf: 'center',
    top: 200,
  },
});

export default WebViewScreen;
