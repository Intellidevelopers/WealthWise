import React, { useRef, useState } from 'react';
import { View, Button, Platform, Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import WheelColorPicker from 'react-native-wheel-color-picker'; // Updated
import * as ImagePicker from 'react-native-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const fonts = ['Arial', 'Courier New', 'Georgia', 'Times New Roman', 'Verdana'];

const FabricEditor = () => {
  const webviewRef = useRef<WebView>(null);
  const [exportedImage, setExportedImage] = useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [showFontSelector, setShowFontSelector] = useState(false);

  const sendMessage = (message: any) => {
    webviewRef.current?.postMessage(JSON.stringify(message));
  };

  const onMessage = (event: any) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'exportImage') {
        setExportedImage(msg.data);
      }
    } catch (e) {}
  };

  const pickImage = () => {
    ImagePicker.launchImageLibrary(
      { mediaType: 'photo', includeBase64: true },
      (response) => {
        if (response.didCancel || response.errorCode) {
          console.log('Image picker cancelled or error');
        } else if (response.assets && response.assets.length > 0) {
          const asset = response.assets[0];
          if (asset.base64) {
            const base64Image = `data:${asset.type};base64,${asset.base64}`;
            sendMessage({ type: 'insertImage', data: base64Image });
          } else if (asset.uri) {
            sendMessage({ type: 'insertImage', data: asset.uri });
          }
        }
      }
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'purple'}}>
      <WebView
        ref={webviewRef}
        originWhitelist={['*']}
        source={{ uri: 'https://www.photopea.com/' }}
        onMessage={onMessage}
        javaScriptEnabled
        domStorageEnabled
        allowFileAccess
        allowUniversalAccessFromFileURLs
        style={{ flex: 1 }}
        />
        <StatusBar style='light'/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  toolbar: {
    backgroundColor: '#eee',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  colorPreview: {
    width: 30,
    height: 30,
    borderRadius: 4,
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: '#999',
  },
  colorPickerContainer: {
    position: 'absolute',
    bottom: 60,
    left: 20,
    right: 20,
    height: 250,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 4,
    padding: 10,
  },
  fontSelector: {
    position: 'absolute',
    bottom: 60,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 4,
    padding: 10,
  },
  fontOption: {
    paddingVertical: 10,
  },
  previewContainer: {
    position: 'absolute',
    bottom: 70,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 10,
    elevation: 4,
  },
});

export default FabricEditor;
