import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';
import { Feather, FontAwesome, Entypo } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import * as Speech from 'expo-speech';
import { SafeAreaView } from 'react-native-safe-area-context';
import CallHeader from '../components/CallHeader';

const VoiceCall = () => {
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const isSpeaking = useRef(false);

  // Call duration timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Function to start TTS
  const startSpeaking = () => {
    if (isMuted) {
      Speech.stop();
      isSpeaking.current = false;
      return;
    }
    if (!isSpeaking.current) {
      isSpeaking.current = true;
      Speech.speak(
        "Hello, this is Forex trading Instructor. How can I assist you today? Please hold while I check your account.",
        {
          onDone: () => {
            // Repeat speech to simulate continuous talk
            if (!isMuted) {
              startSpeaking();
            } else {
              isSpeaking.current = false;
            }
          },
          onStopped: () => {
            isSpeaking.current = false;
          },
          onError: () => {
            isSpeaking.current = false;
          },
        }
      );
    }
  };

  // Start speaking on mount and when mute toggles
  useEffect(() => {
    if (!isMuted) {
      startSpeaking();
    } else {
      Speech.stop();
      isSpeaking.current = false;
    }

    // Stop speaking on unmount
    return () => {
      Speech.stop();
      isSpeaking.current = false;
    };
  }, [isMuted]);

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <ImageBackground source={require('../assets/pattern2.png')} style={styles.container}>
        <CallHeader/>
        <StatusBar style="light" />
      <View style={styles.topContainer}>
        <Image
          source={require('../assets/avatar.png')} // Replace with your own image
          style={styles.avatar}
        />
        <Text style={styles.name}>Mr John Doe</Text>
        <Text style={styles.timer}>{formatTime()}</Text>
      </View>

      <View style={styles.controlsContainer}>
        <TouchableOpacity onPress={() => setIsMuted(!isMuted)} style={styles.iconButton}>
          <Feather name={isMuted ? 'mic-off' : 'mic'} size={32} color="white" />
          <Text style={styles.label}>{isMuted ? 'Unmute' : 'Mute'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.endCallButton} onPress={() => {
          Speech.stop();
          // Add your end call logic here
        }}>
          <Entypo name="phone" size={28} color="white" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsSpeaker(!isSpeaker)} style={styles.iconButton}>
          <FontAwesome name={isSpeaker ? 'volume-up' : 'volume-down'} size={28} color="white" />
          <Text style={styles.label}>{isSpeaker ? 'Speaker' : 'Earpiece'}</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default VoiceCall;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'space-between',
  },
  topContainer: {
    alignItems: 'center',
    top: -150
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    color: 'white',
    fontWeight: 'bold',
  },
  timer: {
    fontSize: 18,
    color: 'lightgray',
    marginTop: 10,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 30,
    marginBottom: 45
  },
  iconButton: {
    alignItems: 'center',
  },
  label: {
    color: 'white',
    marginTop: 6,
    fontSize: 14,
  },
  endCallButton: {
    backgroundColor: '#ff3b30',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
