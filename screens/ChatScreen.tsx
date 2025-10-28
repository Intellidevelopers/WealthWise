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
  Animated,
  Modal,
  Pressable,
} from 'react-native';
import Icon from '@expo/vector-icons/MaterialIcons';
import { Feather } from '@expo/vector-icons';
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
import * as Haptics from 'expo-haptics';
import axios from 'axios';




const ChatScreen = ({ route }: any) => {
  const { conversationId, participant } = route.params;
  const conversationIdStr =
    typeof conversationId === 'string' ? conversationId : conversationId._id;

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

  // --- Delete modal state ---
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

const handleLongPress = (message: any) => {
  // Only allow deleting your own messages
  if (message.sender?._id !== currentUserId) return;

  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  setSelectedMessage(message);
  setDeleteModalVisible(true);
  fadeAnim.setValue(1); // instantly set opacity
};


  const closeModal = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    }).start(() => {
      setDeleteModalVisible(false);
      setSelectedMessage(null);
    });
  };

const handleDelete = async () => {
  if (!selectedMessage) return;

  try {
    // Get token from AsyncStorage
    const stored = await AsyncStorage.getItem('auth-storage');
    if (!stored) throw new Error('No token found');
    const parsed = JSON.parse(stored);
    const token = parsed?.state?.token;
    if (!token) throw new Error('No token found');

    // Call backend with Authorization header
    await axios.delete(
      `https://wealthwise-api-k2g8.onrender.com/api/messages/${selectedMessage._id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Remove from local state
    setMessages((prev) =>
      prev.filter((m) => m._id !== selectedMessage._id)
    );

    Toast.show({
      type: 'success',
      text1: 'Message deleted',
    });

    closeModal();
  } catch (err: any) {
    console.error('Delete failed:', err?.response?.data || err.message);
    Toast.show({
      type: 'error',
      text1: 'Failed to delete message',
    });
  }
};



  // --- Existing useEffect hooks ---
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

      setTimeout(
        () => scrollViewRef.current?.scrollToEnd({ animated: true }),
        200
      );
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
      setTimeout(
        () => scrollViewRef.current?.scrollToEnd({ animated: true }),
        200
      );
    }
  };

  const handleSend = async () => {
    if (!messageText.trim()) return;
    try {
      const newMessage = await sendMessageToConversation(
        conversationIdStr,
        messageText
      );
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

      setTimeout(
        () => scrollViewRef.current?.scrollToEnd({ animated: true }),
        200
      );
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
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        {/* Header */}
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
                {participant?.firstName || 'Unknown'}{' '}
                {participant?.lastName || ''}
              </Text>
              <Text style={styles.status}>Online</Text>
            </View>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          style={styles.chatContainer}
          contentContainerStyle={styles.chatContent}
        >
          {loading ? (
            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={{ marginTop: 50 }}
            />
          ) : messages.length === 0 ? (
            <Text
              style={{ textAlign: 'center', marginTop: 40, color: '#666' }}
            >
              No messages yet
            </Text>
          ) : (
            messages.map((message) => {
              const isMe = message.sender?._id === currentUserId;
              return (
                <TouchableOpacity
                  key={message._id}
                  onLongPress={() => handleLongPress(message)}
                  delayLongPress={1000} // 1s long press
                  style={[
                    styles.messageRow,
                    isMe ? styles.messageRowRight : styles.messageRowLeft,
                  ]}
                >
                  <View
                    style={[
                      styles.messageBubble,
                      isMe ? styles.sent : styles.received,
                    ]}
                  >
                    <Text style={{ color: isMe ? '#fff' : '#000' }}>
                      {message.text}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}

          {isParticipantTyping && (
            <Text style={{ color: '#999', fontStyle: 'italic', marginLeft: 16 }}>
              {participant.firstName} is typing...
            </Text>
          )}
        </ScrollView>

        {/* Delete Modal */}
        <Modal transparent visible={deleteModalVisible} animationType="fade">
          <Pressable style={styles.modalOverlay} onPress={closeModal}>
            <Animated.View
              style={[
                styles.deleteContainer,
                { opacity: fadeAnim },
              ]}
            >
              <Text style={{ marginVertical: 10, fontSize: 18, fontWeight: '600', textAlign: 'center' }}>Are you sure you want to delete this message?</Text>
              <Text style={{ marginVertical: 10 }}>{selectedMessage?.text}</Text>

              <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                <Text style={styles.deleteText}>Delete Message</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </Animated.View>
          </Pressable>
        </Modal>

        {/* Input */}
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
  messageBubble: { borderRadius: 18, padding: 14, maxWidth: '80%' },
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

  // --- Delete Modal ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteContainer: {
    width: 350,
    borderRadius: 12,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
  },
deleteButton: {
    width: '100%',
    padding: 12,
    backgroundColor: 'red',
    borderRadius: 8,
    marginBottom: 10,
  },
  deleteText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  cancelButton: { width: '100%', padding: 12, borderRadius: 8, backgroundColor: '#ccc', marginVertical: 10 },
  cancelText: { textAlign: 'center', fontWeight: '600' },
});


export default ChatScreen;