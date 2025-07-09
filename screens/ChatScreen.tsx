// ChatScreen.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  GestureResponderEvent,
} from 'react-native';
import Icon from '@expo/vector-icons/MaterialIcons';
import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { jwtDecode } from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { Audio } from 'expo-av';

import { colors } from '../components/colors';
import {
  fetchMessagesInConversation,
  sendMessageToConversation,
} from '../api/auth.api';
import io from 'socket.io-client';
import apiClient from '../api/client';

const ChatScreen = ({ route }: any) => {
  const { conversationId, participant } = route.params;
  const conversationIdStr = typeof conversationId === 'string' ? conversationId : conversationId._id;

  const navigation = useNavigation();
  const [messages, setMessages] = useState<any[]>([]);
  const [messageText, setMessageText] = useState('');
  const [currentUserId, setCurrentUserId] = useState('');
  const [loading, setLoading] = useState(true);
  const [isParticipantTyping, setIsParticipantTyping] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);
  const socketRef = useRef<any>(null);
  const typingTimeoutRef = useRef<any>(null);
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    decodeToken();
    loadMessages();

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
      soundRef.current?.unloadAsync();
    };
  }, []);

  useEffect(() => {
    if (currentUserId && !socketRef.current) {
      connectSocket();
    }
  }, [currentUserId]);

  const decodeToken = async () => {
    try {
      const stored = await AsyncStorage.getItem('auth-storage');
      if (!stored) return;
      const parsed = JSON.parse(stored);
      const token = parsed?.state?.token;
      if (!token) return;
      const decoded: any = jwtDecode(token);
      setCurrentUserId(decoded._id || decoded.id);
    } catch (err) {
      console.error('Token decode failed:', err);
    }
  };

  const playMessageSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../assets/notification.mp3'),
        { shouldPlay: true }
      );
      soundRef.current = sound;
    } catch (error) {
      console.warn('❌ Sound play error:', error);
    }
  };

  const connectSocket = () => {
    socketRef.current = io(apiClient.defaults.baseURL, {
      transports: ['websocket'],
      autoConnect: true,
    });

    socketRef.current.on('connect', () => {
      socketRef.current.emit('userConnected', currentUserId);
      socketRef.current.emit('join', conversationIdStr);
    });

    socketRef.current.on('receiveMessage', (message: any) => {
      if (message.sender?._id !== currentUserId) {
        Toast.show({
          type: 'info',
          text1: `${participant.firstName} sent a message`,
          text2: message.text,
        });
        playMessageSound();
      }

      setMessages((prev) => {
        const exists = prev.some((m) => m._id === message._id);
        return exists ? prev : [...prev, message];
      });

      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 200);
    });

    socketRef.current.on('typing', ({ userId }: { userId: string }) => {
      if (userId !== currentUserId) setIsParticipantTyping(true);
    });

    socketRef.current.on('stopTyping', ({ userId }: { userId: string }) => {
      if (userId !== currentUserId) setIsParticipantTyping(false);
    });
  };

  const loadMessages = async () => {
    setLoading(true);
    try {
      const data = await fetchMessagesInConversation(conversationIdStr);
      setMessages(data);
    } catch (err: any) {
      console.error('Fetch failed:', err?.response?.data || err.message);
    } finally {
      setLoading(false);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 200);
    }
  };

  const handleSend = async () => {
    if (!messageText.trim()) return;
    try {
      const newMessage = await sendMessageToConversation(conversationIdStr, messageText);
      socketRef.current.emit('sendMessage', {
        conversationId: conversationIdStr,
        message: newMessage,
      });

      setMessages((prev) => [...prev, newMessage]);
      setMessageText('');
      socketRef.current.emit('stopTyping', {
        conversationId: conversationIdStr,
        userId: currentUserId,
      });

      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 200);
    } catch (err: any) {
      console.error('Send failed:', err?.response?.data || err.message);
    }
  };

  const handleTyping = (text: string) => {
    setMessageText(text);
    socketRef.current.emit('typing', {
      conversationId: conversationIdStr,
      userId: currentUserId,
    });

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      socketRef.current.emit('stopTyping', {
        conversationId: conversationIdStr,
        userId: currentUserId,
      });
    }, 1500);
  };

const initiateVoiceCall = () => {
  (navigation as any).navigate('VoiceCall', {
    targetUserId: participant._id,
    callerId: currentUserId,
    callerName: `${participant.firstName} ${participant.lastName}`,
  });
};


  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
            <Image
              source={
                participant?.avatar
                  ? { uri: participant?.avatar }
                  : require('../assets/images/user.png')
              }
              style={styles.avatar}
            />
            <View>
              <Text style={styles.userName}>
                {participant?.firstName || 'Unknown'} {participant?.lastName || ''}
              </Text>
              <Text style={styles.status}>Online</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <TouchableOpacity onPress={initiateVoiceCall}>
              <AntDesign name='phone' size={24} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name='videocam-outline' size={28} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          style={styles.chatContainer}
          contentContainerStyle={styles.chatContent}
        >
          {loading ? (
            <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
          ) : messages.length === 0 ? (
            <Text style={{ textAlign: 'center', marginTop: 40, color: '#666' }}>No messages yet</Text>
          ) : (
            messages.map((message) => {
              const isMe = message.sender?._id === currentUserId;
              return (
                <View
                  key={message._id}
                  style={[
                    styles.messageRow,
                    isMe ? styles.messageRowRight : styles.messageRowLeft,
                  ]}
                >
                  <View style={[styles.messageBubble, isMe ? styles.sent : styles.received]}>
                    <Text style={{ color: isMe ? '#fff' : '#000' }}>{message.text}</Text>
                  </View>
                </View>
              );
            })
          )}

          {isParticipantTyping && (
            <Text style={{ color: '#999', fontStyle: 'italic', marginLeft: 16 }}>
              {participant.firstName} is typing...
            </Text>
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={messageText}
            onChangeText={handleTyping}
            placeholder="Type a message..."
            placeholderTextColor="#8E8E93"
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Feather name="send" size={18} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontSize: 18, fontWeight: '700', color: '#000' },
  status: { fontSize: 13, color: '#888' },
  chatContainer: { flex: 1 },
  chatContent: { padding: 16, paddingBottom: 24 },
  messageRow: { marginVertical: 6, width: '100%' },
  messageRowLeft: { alignItems: 'flex-start' },
  messageRowRight: { alignItems: 'flex-end' },
  messageBubble: {
    borderRadius: 18,
    padding: 14,
    maxWidth: '80%',
  },
  sent: { backgroundColor: colors.primary },
  received: { backgroundColor: '#E5E5EA' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingBottom: Platform.OS === 'ios' ? 25 : 15,
  },
  input: {
    flex: 1,
    height: 45,
    backgroundColor: '#F2F2F7',
    borderRadius: 30,
    paddingHorizontal: 18,
    fontSize: 16,
    marginHorizontal: 8,
  },
  sendButton: {
    padding: 12,
    backgroundColor: colors.primary,
    borderRadius: 30,
  },
});

export default ChatScreen;
