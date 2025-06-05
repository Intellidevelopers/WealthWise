// screens/ChatMessagesListScreen.tsx
import React from 'react';
import { View, FlatList, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const chatData = [
  {
    id: '1',
    name: 'John Doe',
    lastMessage: 'Your assignment was graded!',
    time: '2h ago',
    avatar: 'https://i.pravatar.cc/100?img=1',
  },
  {
    id: '2',
    name: 'Ms. Smith',
    lastMessage: 'Let’s review the quiz tomorrow.',
    time: '4h ago',
    avatar: 'https://i.pravatar.cc/100?img=2',
  },
  {
    id: '3',
    name: 'AI Tutor',
    lastMessage: 'Ask me anything about physics!',
    time: '1d ago',
    avatar: 'https://i.pravatar.cc/100?img=3',
  },
  {
    id: '4',
    name: 'John Doe',
    lastMessage: 'Your assignment was graded!',
    time: '2h ago',
    avatar: 'https://i.pravatar.cc/100?img=1',
  },
  {
    id: '5',
    name: 'Ms. Smith',
    lastMessage: 'Let’s review the quiz tomorrow.',
    time: '4h ago',
    avatar: 'https://i.pravatar.cc/100?img=2',
  },
  {
    id: '6',
    name: 'AI Tutor',
    lastMessage: 'Ask me anything about physics!',
    time: '1d ago',
    avatar: 'https://i.pravatar.cc/100?img=3',
  },
  {
    id: '7',
    name: 'John Doe',
    lastMessage: 'Your assignment was graded!',
    time: '2h ago',
    avatar: 'https://i.pravatar.cc/100?img=1',
  },
  {
    id: '8',
    name: 'Ms. Smith',
    lastMessage: 'Let’s review the quiz tomorrow.',
    time: '4h ago',
    avatar: 'https://i.pravatar.cc/100?img=2',
  },
  {
    id: '9',
    name: 'AI Tutor',
    lastMessage: 'Ask me anything about physics!',
    time: '1d ago',
    avatar: 'https://i.pravatar.cc/100?img=3',
  },
];

const Chats = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      className="flex-row items-center p-4 bg-gray- rounded-xl mb-3"
      // onPress={() =>
      //   navigation.navigate('ChatScreen' as never, {
      //     userId: item.id,
      //     userName: item.name,
      //     avatar: item.avatar,
      //   } as never)
      // }
    >
      <Image
        source={{ uri: item.avatar }}
        className="w-12 h-12 rounded-full"
      />
      <View className="flex-1 ml-3">
        <Text className="text-base text-gray-800" style={{ fontFamily: 'SemiBold' }} numberOfLines={1}>
          {item.name}
        </Text>
        <Text className="text-sm text-gray-500" numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <Text className="text-xs text-gray-400">{item.time}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="p-4 border-b border-gray-200 bg-white pt-20">
        <Text className="text-3xl text-gray-900" style={{fontFamily: 'Bold'}}>Messages</Text>
      </View>

      {/* Chat List */}
      <FlatList
        data={chatData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Chats;
