import React, { useState, useRef } from 'react'
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  ImageBackground,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler'
import { StatusBar } from 'expo-status-bar'

const initialMessages = [
  {
    id: '1',
    user: 'Alice',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: 'Hey everyone! Welcome to the community forum.',
    timestamp: '10:00 AM',
    likes: 2,
    liked: false,
    replies: [
      {
        id: '1-1',
        user: 'Bob',
        avatar: 'https://randomuser.me/api/portraits/men/35.jpg',
        text: 'Thanks Alice! Happy to be here.',
        timestamp: '10:05 AM',
      },
    ],
  },
  {
    id: '2',
    user: 'Charlie',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'How do you manage state in React Native apps?',
    timestamp: '11:00 AM',
    likes: 1,
    liked: false,
    replies: [],
  },
]

const CURRENT_USER = {
  name: 'You',
  avatar: 'https://randomuser.me/api/portraits/men/99.jpg',
}

// Add group info for header
const GROUP_INFO = {
  name: 'Forex Trading',
  avatar: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=256&h=256',
  members: 128,
}

export default function CommunityForumScreen() {
  const [messages, setMessages] = useState(initialMessages)
  const [inputText, setInputText] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)

  interface Reply {
    id: string
    user: string
    avatar: string
    text: string
    timestamp: string
  }

  interface Message {
    id: string
    user: string
    avatar: string
    text: string
    timestamp: string
    likes: number
    liked: boolean
    replies: Reply[]
  }

  const toggleLike = (msgId: string) => {
    setMessages((prev: Message[]) =>
      prev.map((msg: Message) => {
        if (msg.id === msgId) {
          const liked = !msg.liked
          return { ...msg, liked, likes: liked ? msg.likes + 1 : msg.likes - 1 }
        }
        return msg
      })
    )
  }

  const deleteMessage = (msgId: string) => {
    setMessages((prev: Message[]) => prev.filter((msg: Message) => msg.id !== msgId))
    if (replyingTo === msgId) {
      setReplyingTo(null)
    }
  }

  const sendMessage = () => {
    if (!inputText.trim()) return

    if (replyingTo) {
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.id === replyingTo) {
            return {
              ...msg,
              replies: [
                ...msg.replies,
                {
                  id: `${msg.id}-${msg.replies.length + 1}`,
                  user: CURRENT_USER.name,
                  avatar: CURRENT_USER.avatar,
                  text: inputText,
                  timestamp: new Date().toLocaleTimeString().replace(/:\d+ /, ' '),
                },
              ],
            }
          }
          return msg
        })
      )
      setReplyingTo(null)
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: String(prev.length + 1),
          user: CURRENT_USER.name,
          avatar: CURRENT_USER.avatar,
          text: inputText,
          timestamp: new Date().toLocaleTimeString().replace(/:\d+ /, ' '),
          likes: 0,
          liked: false,
          replies: [],
        },
      ])
    }

    setInputText('')
  }

  interface RenderReplyProps {
    id: string
    user: string
    avatar: string
    text: string
    timestamp: string
  }

  const renderReply = (reply: RenderReplyProps) => {
    const isCurrentUser = reply.user === CURRENT_USER.name
    return (
      <View
        key={reply.id}
        className={`ml-8 mb-2 flex-row items-start max-w-[80%] ${
          isCurrentUser ? 'self-end justify-end' : 'self-start'
        }`}
      >
        {!isCurrentUser && (
          <Image source={{ uri: reply.avatar }} className="w-6 h-6 rounded-full mr-2" />
        )}

        <View className={`p-2 rounded-lg ${isCurrentUser ? 'bg-blue-100' : 'bg-gray-200'}`}>
          <Text className="font-semibold text-sm text-gray-700">{reply.user}</Text>
          <Text className="text-gray-800 text-sm">{reply.text}</Text>
          <Text className="text-xs text-gray-500 text-right">{reply.timestamp}</Text>
        </View>

        {isCurrentUser && (
          <Image source={{ uri: reply.avatar }} className="w-6 h-6 rounded-full ml-2" />
        )}
      </View>
    )
  }

  // Left swipe action (Reply)
  const renderLeftActions = (_progress: any, dragX: any, onPress: () => void) => {
    return (
      <TouchableOpacity
        onPress={onPress}
        className="bg-yellow-300 justify-center items-center px-4 rounded-l-2xl"
        style={{ width: 80, height: '100%' }}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={24} color="black" />
        <Text>Reply</Text>
      </TouchableOpacity>
    )
  }

  // Right swipe action (Delete) only if current user
  const renderRightActions = (_progress: any, dragX: any, onPress: () => void) => {
    return (
      <TouchableOpacity
        onPress={onPress}
        className="bg-red-500 justify-center items-center px-4 rounded-r-2xl"
        style={{ width: 80, height: '100%' }}
      >
        <Ionicons name="trash-outline" size={24} color="white" />
        <Text className="text-white">Delete</Text>
      </TouchableOpacity>
    )
  }

  // Double-tap detection ref
  const lastTapRef = useRef<{ [key: string]: number }>({})

  const handleDoubleTap = (id: string) => {
    const now = Date.now()
    if (lastTapRef.current[id] && now - lastTapRef.current[id] < 300) {
      toggleLike(id)
    }
    lastTapRef.current[id] = now
  }

  const renderMessage = ({ item }: { item: Message }) => {
    const isCurrentUser = item.user === CURRENT_USER.name

    return (
      <Swipeable
        renderLeftActions={(progress, dragX) =>
          renderLeftActions(progress, dragX, () => {
            setReplyingTo(item.id)
          })
        }
        renderRightActions={
          isCurrentUser
            ? (progress, dragX) =>
                renderRightActions(progress, dragX, () => {
                  deleteMessage(item.id)
                })
            : undefined
        }
        overshootLeft={false}
        overshootRight={false}
      >
        <View className={`mb-4 flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}>
          <View className={`flex-row items-end ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <Image source={{ uri: item.avatar }} className="w-10 h-10 rounded-full" />

            {/* Message bubble with double-tap */}
            <TouchableWithoutFeedback onPress={() => handleDoubleTap(item.id)}>
              <View
                className={`p-3 rounded-2xl max-w-[75%] mx-2 ${
                  isCurrentUser ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <Text
                  className={`font-bold mb-1 ${isCurrentUser ? 'text-white' : 'text-gray-800'}`}
                >
                  {item.user}
                </Text>
                <Text className={`${isCurrentUser ? 'text-white' : 'text-gray-900'} text-base`}>
                  {item.text}
                </Text>
                <View className="flex-row justify-between items-center mt-1">
                  <Text
                    className={`text-xs ${
                      isCurrentUser ? 'text-blue-200' : 'text-gray-600'
                    }`}
                  >
                    {item.timestamp}
                  </Text>
                  <View className="flex-row items-center ml-2">
                    <Ionicons
                      name={item.liked ? 'heart' : 'heart-outline'}
                      size={16}
                      color={item.liked ? 'red' : isCurrentUser ? 'white' : 'gray'}
                    />
                    <Text
                      className={`ml-1 text-xs ${
                        isCurrentUser ? 'text-white' : 'text-gray-600'
                      }`}
                    >
                      {item.likes}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </View>
      </Swipeable>
    )
  }

  return (
    <GestureHandlerRootView>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 bg-white"
      >
        <ImageBackground source={require('../assets/pattern2.png')} className='flex-1'>
                  {/* Forum Header */}
        <View className="flex-row items-center px-4 py-3 pt-16 bg-gray-800">
          <Image
            source={{ uri: GROUP_INFO.avatar }}
            className="w-12 h-12 rounded-full border-2 border-white"
          />
          <View className="flex-1 ml-3">
            <Text className="text-white font-bold text-2xl">{GROUP_INFO.name}</Text>
            <Text className="text-blue-100 text-md">{GROUP_INFO.members} members</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="information-circle-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
        {/* End Forum Header */}

        <View className="flex-1 px-4 pt-4">
          <FlatList
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 90 }}
            keyboardShouldPersistTaps="handled"
          />
        </View>

        {replyingTo && (
          <View className="flex-row items-center justify-between bg-yellow-100 px-4 py-2 border-t border-b border-yellow-300">
            <Text className="text-yellow-800">Replying to message #{replyingTo}</Text>
            <TouchableOpacity onPress={() => setReplyingTo(null)}>
              <Ionicons name="close-circle" size={24} color="red" />
            </TouchableOpacity>
          </View>
        )}

        {/* Input Container */}
        <View className="flex-row items-center mb-8 px-4">
          <TextInput
            placeholder={replyingTo ? 'Type your reply...' : 'Type a message...'}
            value={inputText}
            onChangeText={setInputText}
            className="flex-1 rounded-full border border-gray-300 px-4 py-4 text-base bg-gray-200"
          />
          <TouchableOpacity
            onPress={sendMessage}
            disabled={!inputText.trim()}
            className={`ml-2 rounded-full bg-white p-3 ${!inputText.trim() ? 'opacity-50' : ''}`}
          >
            <Ionicons name="send" size={24} color="purple" />
          </TouchableOpacity>
        </View>
        <StatusBar style='light'/>
        </ImageBackground>
      </KeyboardAvoidingView>
    </GestureHandlerRootView>
  )
}
