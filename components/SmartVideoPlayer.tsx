import React, { useState, useRef, useEffect } from 'react';
import { View, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import * as ScreenOrientation from 'expo-screen-orientation';
import { MaterialIcons } from '@expo/vector-icons';

const SmartVideoPlayer = ({ source }: { source: string }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [loading, setLoading] = useState(false);
  const videoRef = useRef<Video>(null);

  useEffect(() => {
    // Listen for orientation but don’t change layout — just unlock screen orientation
    const enableOrientation = async () => {
      await ScreenOrientation.unlockAsync(); // allow both orientations
    };
    enableOrientation();

    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{ uri: source }}
        resizeMode={ResizeMode.COVER} // fills the entire player area
        useNativeControls
        shouldPlay={isPlaying}
        onLoadStart={() => setLoading(true)}
        onReadyForDisplay={() => setLoading(false)}
        onError={(e) => console.error('Video error:', e)}
        style={styles.video}
      />

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      {/* Play/Pause Floating Button */}
      <TouchableOpacity
        onPress={() => {
          setIsPlaying((prev) => !prev);
          if (isPlaying) videoRef.current?.pauseAsync();
          else videoRef.current?.playAsync();
        }}
        style={styles.playPauseButton}
      >
        <MaterialIcons
          name={isPlaying ? 'pause-circle' : 'play-circle'}
          size={28}
          color="#fff"
        />
      </TouchableOpacity>
    </View>
  );
};

export default SmartVideoPlayer;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220, // fixed height (can be adjusted)
    backgroundColor: 'black',
    borderRadius: 8,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  playPauseButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 8,
    borderRadius: 20,
  },
});
