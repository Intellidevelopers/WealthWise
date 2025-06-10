// screens/ChatMessagesListScreen.tsx
import React from 'react';
import { View, FlatList, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const chatData = [
  {
    id: '1',
    displayName: 'John Doe',
    lastMessage: 'Your assignment was graded!',
    time: '2h ago',
    avatar: 'https://i.pravatar.cc/100?img=1',
    messages: [
      { id: 1, text: 'Hello!', sender: 'other', date: '1:26 AM' },
      { id: 2, text: 'Your assignment was graded!', sender: 'other', date: '1:30 AM' },
      { id: 3, text: 'Thanks!', sender: 'me', date: '1:35 AM' },
    ],
  },
  {
    id: '2',
    displayName: 'Jane Smith',
    lastMessage: 'Can you review my code?',
    time: '1d ago',
    avatar: 'https://i.pravatar.cc/100?img=2',
    messages: [
      { id: 1, text: 'Hey, can you review my code?', sender: 'other', date: '12:00 PM' },
      { id: 2, text: 'Sure, I will check it out.', sender: 'me', date: '12:05 PM' },
    ],
  },
  {
    id: '3',
    displayName: 'Alice Johnson',
    lastMessage: 'Let’s meet tomorrow.',
    time: '3d ago',
    avatar: 'https://i.pravatar.cc/100?img=3',
    messages: [
      { id: 1, text: 'Let’s meet tomorrow.', sender: 'other', date: '10:00 AM' },
      { id: 2, text: 'Sounds good!', sender: 'me', date: '10:05 AM' },
    ],
  },
  {
    id: '4',
    displayName: 'Bob Brown',
    lastMessage: 'Did you see the latest updates?',
    time: '5d ago',
    avatar: 'https://i.pravatar.cc/100?img=4',
    messages: [
      { id: 1, text: 'Did you see the latest updates?', sender: 'other', date: '9:00 AM' },
      { id: 2, text: 'Yes, I did!', sender: 'me', date: '9:05 AM' },
    ],
  },
  {
    id: '5',
    displayName: 'Charlie Green',
    lastMessage: 'I have a question about the project.',
    time: '1w ago',
    avatar: 'https://i.pravatar.cc/100?img=5',
    messages: [
      { id: 1, text: 'I have a question about the project.', sender: 'other', date: '8:00 AM' },
      { id: 2, text: 'Sure, what is it?', sender: 'me', date: '8:05 AM' },
    ],
  },
  {
    id: '6',
    displayName: 'David Wilson',
    lastMessage: 'Can we reschedule our meeting?',
    time: '2w ago',
    avatar: 'https://i.pravatar.cc/100?img=6',
    messages: [
      { id: 1, text: 'Can we reschedule our meeting?', sender: 'other', date: '7:00 AM' },
      { id: 2, text: 'Yes, let’s do it.', sender: 'me', date: '7:05 AM' },
    ],
  },
  {
    id: '7',
    displayName: 'Eve White',
    lastMessage: 'I sent you the files.',
    time: '3w ago',
    avatar: 'https://i.pravatar.cc/100?img=7',
    messages: [
      { id: 1, text: 'I sent you the files.', sender: 'other', date: '6:00 AM' },
      { id: 2, text: 'Got it, thanks!', sender: 'me', date: '6:05 AM' },
    ],
  },
  {
    id: '8',
    displayName: 'Frank Black',
    lastMessage: 'Let’s catch up later.',
    time: '4w ago',
    avatar: 'https://i.pravatar.cc/100?img=8',
    messages: [
      { id: 1, text: 'Let’s catch up later.', sender: 'other', date: '5:00 AM' },
      { id: 2, text: 'Sure, talk to you soon!', sender: 'me', date: '5:05 AM' },
    ],
  },
  {
    id: '9',
    displayName: 'Grace Lee',
    lastMessage: 'I need your feedback on the design.',
    time: '5w ago',
    avatar: 'https://i.pravatar.cc/100?img=9',
    messages: [
      { id: 1, text: 'I need your feedback on the design.', sender: 'other', date: '4:00 AM' },
      { id: 2, text: 'I will check it out today.', sender: 'me', date: '4:05 AM' },
    ],
  },
  {
    id: '10',
    displayName: 'Hank Miller',
    lastMessage: 'Thanks for your help!',
    time: '6w ago',
    avatar: 'https://i.pravatar.cc/100?img=10',
    messages: [
      { id: 1, text: 'Thanks for your help!', sender: 'other', date: '3:00 AM' },
      { id: 2, text: 'You are welcome!', sender: 'me', date: '3:05 AM' },
    ],
  },
  // ... other chats
];




const Chats = () => {
  // const navigation = useNavigation();
  // Inside component:
const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderItem = ({ item }: any) => (
    // Replace the TouchableOpacity with this
<TouchableOpacity
  className="flex-row items-center p-4 bg-gray- rounded-xl mb-3"
    onPress={() =>
      navigation.navigate('ChatScreen', {
        userId: item.id,
        userName: item.displayName,
        avatar: item.avatar,
        lastMessage: item.lastMessage,
        messages: item.messages, // pass the messages here
      })
    }

>
      <Image
        source={{ uri: item.avatar }}
        className="w-12 h-12 rounded-full"
      />
      <View className="flex-1 ml-3">
        <Text className="text-base text-gray-800" style={{ fontFamily: 'SemiBold' }} numberOfLines={1}>
          {item.displayName}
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
