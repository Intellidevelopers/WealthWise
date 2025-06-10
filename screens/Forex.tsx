import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const Forex = () => {
  return (
    <SafeAreaView style={styles.container}>
      <WebView 
        source={{ uri: 'https://forex-fun-practice-pad.vercel.app/' }} 
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
      />
      <StatusBar style='light'/>
    </SafeAreaView>
  );
};

export default Forex;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090E1A'
  },
  webview: {
    flex: 1,
  },
});
