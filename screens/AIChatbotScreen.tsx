import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
};

const AIChatbotScreen = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hello, Boss! Am Ready To Help You\nAsk me anything on your mind. Am here to assist you!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const slideAnim = useRef(new Animated.Value(-250)).current;

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: `You said: ${userMsg.text}`,
      };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 1500);
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      className={`my-1 px-4 py-2 mb-2 rounded-xl max-w-[80%] ${
        item.sender === 'user' ? 'bg-purple-500 self-end' : 'bg-gray-200 self-start'
      }`}
    >
      <Text className={`text-md ${item.sender === 'user' ? 'text-white' : 'text-black'}`}>{item.text}</Text>
    </View>
  );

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
      {/* Sidebar Overlay */}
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
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20, marginTop: 40 }}>History</Text>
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
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1 }}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-2">
              <Ionicons name="menu" size={24} color="black" onPress={openSidebar} />
              <Text className="text-2xl font-bold">Wise-GPT</Text>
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
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={renderMessage}
              className="flex-1 px-4"
              contentContainerStyle={{ paddingBottom: 80 }}
            />

            {isTyping && (
              <View className="flex-row items-center px-4 pb-2">
                <ActivityIndicator size="small" color="#555" />
                <Text className="ml-2 text-gray-500">Typing...</Text>
              </View>
            )}

            {/* Input Area */}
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
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AIChatbotScreen;
