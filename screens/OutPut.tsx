import React from 'react';
import { View, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // adjust path

type OutputScreenProps = NativeStackScreenProps<RootStackParamList, 'OutPut'>;

const Output = ({ route }: OutputScreenProps) => {
  const { code } = route.params;

  return (
    <View style={{ flex: 1 }}>
      <View style={{ height: 56, backgroundColor: '#1e40af', justifyContent: 'center', paddingHorizontal: 16 }}>
        <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>Output</Text>
      </View>

      <WebView
        originWhitelist={['*']}
        source={{ html: code }}
        style={{ flex: 1 }}
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  );
};

export default Output;
