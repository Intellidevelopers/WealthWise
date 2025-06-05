import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // adjust path as needed
import { StatusBar } from 'expo-status-bar';

type PlaygroundScreenProp = NativeStackNavigationProp<RootStackParamList, 'Playground'>;

const Playground = () => {
  const navigation = useNavigation<PlaygroundScreenProp>();  // Correctly typed here
  const editorRef = useRef(null);
  const [language, setLanguage] = useState('html');
    const webviewRef = useRef<WebView>(null);

  const [code, setCode] = useState(`<html>
  <body>
    <h1>Hello Monaco!</h1>
  </body>
</html>`);

  const handleRun = () => {
    navigation.navigate('OutPut', { code, language });  // no error now
  };

  // Handle messages from the WebView (code changes)
  const onMessage = (event: any) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'codeChange') {
        setCode(msg.code);
      }
    } catch {
      // ignore JSON errors
    }
  };

  // Load editor.html locally on iOS, or via Android asset path
  const editorSource = Platform.OS === 'android'
    ? { uri: 'file:///android_asset/editor.html' }
    : require('../assets/editor.html');

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={{ height: 80, backgroundColor: '#007acc', justifyContent: 'center', paddingHorizontal: 15, }}>
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 30 }}>Code Playground</Text>
      </View>

      {/* Monaco Editor */}
      <WebView
        ref={webviewRef}
        source={editorSource}
        onMessage={onMessage}
        javaScriptEnabled
        domStorageEnabled
        allowFileAccess
        allowUniversalAccessFromFileURLs
        style={{ flex: 1 }}
      />

      {/* Run Button */}
      <TouchableOpacity
        style={{ backgroundColor: '#28a745', padding: 30 }}
        onPress={handleRun}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontSize: 18, fontWeight: '600' }}>
          Run Code
        </Text>
      </TouchableOpacity>
      <StatusBar style="light" />
    </View>
  );
};

export default Playground;
