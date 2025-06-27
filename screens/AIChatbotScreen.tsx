import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  InteractionManager,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';


type Message = {
  id: string;
  sender: 'user' | 'bot' | 'typing';
  text: string;
};

const STORAGE_KEY = '@chat_history';

const AIChatbotScreen = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const flatListRef = useRef<FlatList>(null);
  const slideAnim = useRef(new Animated.Value(-250)).current;

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    saveMessages();
    InteractionManager.runAfterInteractions(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    });
  }, [messages]);

  const saveMessages = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (err) {
      console.error('Failed to save messages:', err);
    }
  };

  const loadMessages = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setMessages(JSON.parse(stored));
      } else {
        setMessages([
          {
            id: '1',
            sender: 'bot',
            text:
              "Hello, Boss! Am Ready To Help You\nAsk me anything on your mind. Am here to assist you!",
          },
        ]);
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const typingId = (Date.now() + 1).toString();
    const typingMessage: Message = {
      id: typingId,
      sender: 'typing',
      text: '...',
    };
    setMessages((prev) => [...prev, typingMessage]);

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer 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',
        },
        body: JSON.stringify({
          model: 'mistralai/mistral-7b-instruct',
          messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: userMsg.text },
          ],
        }),
      });

      const data = await response.json();
      const botContent = data?.choices?.[0]?.message?.content?.trim() || "Sorry, I couldn't understand that.";

      const botMsg: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'bot',
        text: botContent,
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === typingId ? botMsg : msg))
      );
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMsg: Message = {
        id: (Date.now() + 3).toString(),
        sender: 'bot',
        text: 'Oops! Something went wrong. Try again later.',
      };
      setMessages((prev) =>
        prev.map((msg) => (msg.id === typingId ? errorMsg : msg))
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleNewChat = async () => {
    const initialMessage: Message = {
      id: Date.now().toString(),
      sender: 'bot',
      text:
        "Hello, Boss! Am Ready To Help You\nAsk me anything on your mind. Am here to assist you!",
    };
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setMessages([initialMessage]);
    } catch (err) {
      console.error('Failed to reset chat:', err);
    }
  };

const renderMessage = ({ item }: { item: Message }) => {
  const isUser = item.sender === 'user';
  const isTyping = item.sender === 'typing';

  return (
    <View
      className={`my-1 px-4 py-2 mb-2 rounded-xl max-w-[80%] ${
        isUser ? 'bg-purple-500 self-end' : 'bg-gray-200 self-start'
      }`}
      style={{ position: 'relative' }}
    >
      {isTyping ? (
        <Text className="text-black text-md">Thinking...</Text>
      ) : (
        <>
          <Text className={`text-md ${isUser ? 'text-white' : 'text-black'}`}>
            {item.text}
          </Text>
          {!isUser && (
            <TouchableOpacity
              onPress={() => Clipboard.setStringAsync(item.text)}
              style={{
                position: 'absolute',
                bottom: 4,
                right: 6,
                padding: 4,
              }}
            >
              <Ionicons name="copy-outline" size={16} color="#555" />
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -250,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setIsSidebarOpen(false));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {isSidebarOpen && (
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.3)',
              zIndex: 10,
            }}
          >
            <Animated.View
              style={{
                width: 250,
                backgroundColor: '#fff',
                height: '100%',
                padding: 20,
                transform: [{ translateX: slideAnim }],
                position: 'absolute',
                left: 0,
                top: 0,
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20, marginTop: 40 }}>
                History
              </Text>
              {messages.filter((msg) => msg.sender === 'user').length === 0 ? (
                <Text>No history yet</Text>
              ) : (
                <FlatList
                  data={messages.filter((msg) => msg.sender === 'user')}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <Text style={{ marginBottom: 10, color: '#333' }}>• {item.text}</Text>
                  )}
                />
              )}
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      )}

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
          <View style={{ flex: 1 }}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-2">
              <Ionicons name="menu" size={24} color="black" onPress={openSidebar} />
              <Text className="text-2xl font-bold">Wise-GPT</Text>
              <TouchableOpacity onPress={handleNewChat}>
                <Ionicons name="create-outline" size={24} color="black" />
              </TouchableOpacity>
            </View>

            {/* Welcome Section */}
            <View className="items-center p-4 mb-2">
              <Image
                source={require('../assets/AI.png')}
                className="w-32 h-32"
                resizeMode="contain"
              />
              <Text className="text-2xl font-bold">Hello, Boss!</Text>
              <Text className="text-lg font-semibold mt-1">Am Ready To Help You</Text>
              <Text className="text-center text-gray-600 mt-1 px-6">
                Ask me anything on your mind. Am here to assist you!
              </Text>
            </View>

            {/* Chat Area */}
            <FlatList
              ref={flatListRef}
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={renderMessage}
              className="flex-1 px-4"
              contentContainerStyle={{ paddingBottom: 100 }}
            />

            {/* Input */}
            <View className="absolute pb-2 bottom-0 left-0 right-0 flex-row items-center p-4 bg-white border-t border-gray-200">
              <TextInput
                placeholder="Ask what's on your mind..."
                value={input}
                onChangeText={setInput}
                className="flex-1 bg-gray-100 rounded-full px-4 py-4 mr-2"
              />
              <TouchableOpacity onPress={handleSend} className="bg-purple-500 rounded-full p-3">
                <Ionicons name="send" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AIChatbotScreen;
