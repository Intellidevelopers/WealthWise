import React, { useState, useRef } from 'react';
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
  Animated,
} from 'react-native';
import Icon from '@expo/vector-icons/MaterialIcons';
import {
  PanGestureHandler,
  State,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import { colors } from '../components/colors';
import moment from 'moment';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  date?: string;
  replyTo?: Message | null;
}

const ChatScreen = ({ route }: any) => {
  const { messages: initialMessages } = route.params;
  const [messages, setMessages] = useState<Message[]>(initialMessages ?? []);
  const [messageText, setMessageText] = useState('');
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const navigation = useNavigation();

  // For tracking horizontal pan translation per message (store refs by message ID)
  const translationXRefs = useRef<{ [key: number]: Animated.Value }>({});

  const handleSend = () => {
    if (!messageText.trim()) return;

    const timestamp = moment().format('h:mm A');

    const newMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: 'me',
      date: timestamp,
      replyTo,
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessageText('');
    setReplyTo(null);

    setTimeout(() => {
      const replyTimestamp = moment().format('h:mm A');
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: 'Thanks for your message!',
          sender: 'other',
          date: replyTimestamp,
        },
      ]);
    }, 1000);
  };

  const onGestureEvent = (messageId: number) =>
    Animated.event([{ nativeEvent: { translationX: translationXRefs.current[messageId] } }], {
      useNativeDriver: true,
    });

  const onHandlerStateChange = (
    event: PanGestureHandlerGestureEvent,
    message: Message,
    isMe: boolean,
  ) => {
    if (!translationXRefs.current[message.id]) {
      translationXRefs.current[message.id] = new Animated.Value(0);
    }

    if (event.nativeEvent.state === State.END) {
      const translationX = event.nativeEvent.translationX;

      if (translationX > 50 && !isMe) {
        // Trigger reply to message
        setReplyTo(message);
      }

      // Animate message bubble back to original position
      Animated.timing(translationXRefs.current[message.id], {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const renderMessage = (message: Message) => {
    const isMe = message.sender === 'me';

    if (!translationXRefs.current[message.id]) {
      translationXRefs.current[message.id] = new Animated.Value(0);
    }

    // Interpolate opacity for the "Reply" indicator based on swipe distance
    const replyOpacity = translationXRefs.current[message.id].interpolate({
      inputRange: [30, 80],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    });

    return (
      <PanGestureHandler
        key={message.id}
        enabled={!isMe}
        onGestureEvent={onGestureEvent(message.id)}
        onHandlerStateChange={(event) => onHandlerStateChange(event, message, isMe)}
      >
        <Animated.View
          style={[
            styles.messageBubble,
            isMe ? styles.sent : styles.received,
            {
              alignSelf: isMe ? 'flex-end' : 'flex-start',
              backgroundColor: isMe ? colors.primary : '#fff',
              transform: [{ translateX: translationXRefs.current[message.id] }],
            },
          ]}
        >
          {/* Reply indicator */}
          {!isMe && (
            <Animated.View style={[styles.replyIndicator, { opacity: replyOpacity }]}>
              <Icon name="reply" size={20} color={colors.primary} />
              <Text style={{ color: colors.primary, marginLeft: 5 }}>Reply</Text>
            </Animated.View>
          )}

          {message.date && (
            <Text style={[styles.sectionTitle, { color: isMe ? '#fff' : '#000', fontSize: 10 }]}>
              {message.date}
            </Text>
          )}

          {message.replyTo && (
            <Text style={{ fontSize: 12, color: '#eee', marginBottom: 4, fontStyle: 'italic' }}>
              Replying to: {message.replyTo.text}
            </Text>
          )}
          <Text style={{ color: isMe ? '#fff' : '#000', fontSize: 16, lineHeight: 22 }}>
            {message.text}
          </Text>
        </Animated.View>
      </PanGestureHandler>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Icon name="arrow-back" size={24} color="#000" />
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=1' }} style={styles.avatar} />
            <View>
              <Text style={styles.userName}>Danny Hopkins</Text>
              <Text style={styles.status}>Online</Text>
            </View>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('VoiceCall' as never)}>
              <Icon name="call" size={24} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('VideoCall' as never)}>
              <Icon name="videocam" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Chat Content */}
        <ScrollView showsVerticalScrollIndicator={false} style={styles.chatContainer} contentContainerStyle={styles.chatContent}>
          {messages.map(renderMessage)}
        </ScrollView>

        {/* Reply Box */}
        {replyTo && (
          <View style={{ padding: 8, backgroundColor: '#eef', borderTopWidth: 1 }}>
            <Text>Replying to: {replyTo.text}</Text>
            <TouchableOpacity onPress={() => setReplyTo(null)}>
              <Text style={{ color: 'red', marginTop: 4 }}>Cancel Reply</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={messageText}
            onChangeText={setMessageText}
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
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    paddingTop: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userName: {
    fontSize: 18,
    color: '#000000',
    fontWeight: '700',
  },
  status: {
    fontSize: 13,
    color: '#8E8E93',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 24,
  },
  chatContainer: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
    paddingBottom: 24,
  },
  messageBubble: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    maxWidth: '90%',
  },
  received: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  sent: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  replyIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    left: 10,
    top: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingBottom: Platform.OS === 'ios' ? 25 : 15, // Adjust for iOS keyboard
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
