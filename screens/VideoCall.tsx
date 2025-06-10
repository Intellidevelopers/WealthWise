import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  PanResponder,
} from 'react-native';
import { Ionicons, Feather, Entypo } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Video, ResizeMode } from 'expo-av';

const bgVideo = require('../assets/tutor.mp4');
const pipImage = require('../assets/woman.mp4');

const VideoCall = () => {
  const [isPipMain, setIsPipMain] = useState(false);
  const pan = useRef(new Animated.ValueXY({ x: 250, y: 60 })).current;

  const toggleView = () => {
    setIsPipMain(!isPipMain);
  };

const panResponder = useRef(
  PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      pan.extractOffset(); // 👈 Correct way to persist offset
    },
    onPanResponderMove: Animated.event(
      [null, { dx: pan.x, dy: pan.y }],
      { useNativeDriver: false }
    ),
    onPanResponderRelease: () => {
      pan.flattenOffset(); // 👈 Reset the offset after gesture
    },
  })
).current;


  return (
    <View style={styles.background}>
      {/* Main Background Video */}
      <Video
        source={isPipMain ? pipImage : bgVideo}
        style={StyleSheet.absoluteFill}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping
      />

      {/* Top Info */}
      <View style={styles.headcontrolsContainer}>
        <View style={styles.topInfo}>
          <View style={{ top: -10, maxWidth: 220 }}>
            <Text style={styles.name} numberOfLines={1}>Catherine Lynch</Text>
            <Text style={styles.time}>02:35</Text>
          </View>
        </View>
      </View>

      {/* PiP View */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.pipContainer, pan.getLayout()]}
      >
        <TouchableOpacity onPress={toggleView}>
          <View style={styles.pip}>
            <Video
              source={isPipMain ? bgVideo : pipImage}
              style={StyleSheet.absoluteFill}
              resizeMode={ResizeMode.COVER}
              shouldPlay
              isLooping
            />
          </View>
        </TouchableOpacity>
      </Animated.View>

      {/* Bottom Controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="color-palette-outline" size={28} color="white" />
            <Text style={styles.iconLabel}>Effects</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Feather name="mic-off" size={28} color="white" />
            <Text style={styles.iconLabel}>Mute</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="camera-reverse-outline" size={28} color="white" />
            <Text style={styles.iconLabel}>Flip</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.iconButton, styles.endCall]}>
            <Entypo name="phone" size={28} color="white" />
            <Text style={styles.iconLabel}>End</Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatusBar style="light" />
    </View>
  );
};

export default VideoCall;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'black',
  },
  topInfo: {
    marginTop: 50,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  time: {
    color: 'white',
    fontSize: 14,
    marginTop: 4,
  },
  pipContainer: {
    position: 'absolute',
    zIndex: 999,
  },
  pip: {
    width: 120,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative', // Important for absoluteFill to work
    backgroundColor: 'black',
  },
  controlsContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingVertical: 20,
    paddingBottom: 40,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  iconButton: {
    alignItems: 'center',
  },
  iconLabel: {
    color: 'white',
    fontSize: 12,
    marginTop: 5,
  },
  endCall: {
    backgroundColor: '#ff3b30',
    padding: 15,
    borderRadius: 40,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 30,
  },
  headcontrolsContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingVertical: 0,
  },
});
