import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, FlatList, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { fetchConversations, fetchUnreadCounts } from '../../api/auth.api';
import io from 'socket.io-client';
import apiClient from '../../api/client';
import { useBottomTabBarBadgeStore } from '../../store/tabBadge.store';
import moment from 'moment';

interface Conversation {
  _id: string;
  participant: {
    userId: string;
    firstName: string;
    lastName: string;
    avatar: string;
  };
  updatedAt?: string;
  unread?: number;
}

interface UnreadCount {
  conversationId: string;
  count: number;
}

const Chats = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const socketRef = useRef<any>(null);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const setTabBadge = useBottomTabBarBadgeStore((state) => state.setBadge);
const [loading, setLoading] = useState(false);

  // ✅ Load data when screen focuses
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  useEffect(() => {
    setupSocket();
    return () => socketRef.current?.disconnect();
  }, []);

const loadData = async () => {
  setLoading(true); // start loader
  try {
    const [convData, unreadData] = await Promise.all([
      fetchConversations(),
      fetchUnreadCounts(),
    ]);

    const withUnread: Conversation[] = convData.map((conv: Conversation) => {
      const unreadObj = unreadData.find((c: UnreadCount) => c.conversationId === conv._id);
      return { ...conv, unread: unreadObj?.count || 0 };
    });

    setConversations(withUnread);

    const totalUnread = withUnread.reduce((sum, conv) => sum + (conv.unread || 0), 0);
    setTabBadge('Messages', totalUnread);
  } catch (err) {
    console.error('Failed to load conversations:', err);
  } finally {
    setLoading(false); // stop loader
  }
};


  const setupSocket = () => {
    socketRef.current = io(apiClient.defaults.baseURL, { transports: ['websocket'] });

    socketRef.current.on('connect', () => {
      console.log('🟢 Socket connected (Chats)');
    });

    socketRef.current.on('refreshConversations', () => {
      loadData();
    });

    socketRef.current.on('disconnect', () => {
      console.log('🔴 Socket disconnected (Chats)');
    });
  };

  const renderItem = ({ item }: { item: Conversation }) => (
    <TouchableOpacity
      className="flex-row items-center p-4 bg-white rounded-xl mb-3"
      onPress={() =>
        navigation.navigate('ChatScreen', {
          userId: item.participant.userId,
          userName: `${item.participant.firstName} ${item.participant.lastName}`,
          avatar: item.participant.avatar,
          conversationId: { _id: item._id },
          participant: {
            _id: item.participant.userId,
            firstName: item.participant.firstName,
            lastName: item.participant.lastName,
            avatar: item.participant.avatar,
          },
        })
      }
    >
      <Image
          source={
            item.participant.avatar
              ? { uri: item.participant.avatar }
              : require('../../assets/images/user.png') // local fallback
          }
          className="w-16 h-16 rounded-full"
        />

      <View className="flex-1 ml-3">
        <Text className="text-base text-gray-800" style={{ fontFamily: 'SemiBold' }} numberOfLines={1}>
          {item.participant.firstName} {item.participant.lastName}
        </Text>
        <Text className="text-sm text-gray-500" numberOfLines={1}>
          Tap to continue chat
        </Text>
      </View>

      {/* 🔔 Unread Badge */}
      {(item.unread ?? 0) > 0 && (
        <View style={{ backgroundColor: 'red', borderRadius: 12, paddingHorizontal: 6, marginRight: 6 }}>
          <Text style={{ color: '#fff', fontSize: 12 }}>{item.unread}</Text>
        </View>
      )}

      {/* 🕒 Timestamp */}
      {item.updatedAt && (
        <Text className="text-xs text-gray-400" style={{ marginLeft: 6 }}>
          {moment(item.updatedAt).fromNow()}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      <View className="p-4 border-b border-gray-200 pt-20 bg-white">
        <Text className="text-3xl font-bold text-gray-900">Messages</Text>
      </View>

{loading ? (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#9333ea" />
      </View>
    ) : conversations.length === 0 ? (
      // ✅ Empty State Fallback
      <View className="flex-1 justify-center items-center px-6">
        <Image
          source={require('../../assets/icons/empty.png')} // optional illustration
          style={{ width: 120, height: 120, marginBottom: 16 }}
          resizeMode="contain"
        />
        <Text className="text-lg font-semibold text-gray-700 mb-2">
          No messages yet
        </Text>
        <Text className="text-sm text-gray-500 text-center">
          When you start new conversations, they’ll appear here.
        </Text>
      </View>
    ) : (
      <FlatList
        data={conversations}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    )}
    </View>
  );
};

export default Chats;
