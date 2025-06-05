import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';

const sampleCommunities = [
  {
    id: '1',
    name: 'Programming Enthusiasts',
    icon: 'https://img.icons8.com/color/96/react-native.png',
    members: 1240,
  },
  {
    id: '2',
    name: 'Forex Trading Experts',
    icon: 'https://img.icons8.com/color/96/bitcoin--v1.png',
    members: 892,
  },
  {
    id: '3',
    name: 'Design and Creativity',
    icon: 'https://img.icons8.com/color/96/money.png',
    members: 523,
  },
];

const Communities = () => {
  const [joined, setJoined] = useState<string[]>([]);
  const navigation = useNavigation();

  const handleJoin = (id: string) => {
    if (!joined.includes(id)) {
      setJoined((prev) => [...prev, id]);
    }
  };

  const renderItem = ({ item }: { item: typeof sampleCommunities[0] }) => {
    const isJoined = joined.includes(item.id);
    return (
      <View className="flex-row items-center justify-between bg-gray-100 p-4 rounded-xl mb-3">
        <View className="flex-row items-center space-x-3 gap-2">
          <Image source={{ uri: item.icon }} className="w-12 h-12 rounded-full" />
          <View>
            <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
            <Text className="text-sm text-gray-500">{item.members} members</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => handleJoin(item.id)}
          className={`px-4 py-2 rounded-full ${isJoined ? 'bg-purple-200' : 'bg-purple-600'}`}
        >
          <Text className={`text-sm font-medium ${isJoined ? 'text-green-800' : 'text-white'}`}>
            {isJoined ? 'Joined' : 'Join'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-white px-4 pt-6">
      <Text className="text-2xl font-bold mb-4 text-gray-900 mt-12">Communities</Text>
      <FlatList
        data={sampleCommunities}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
      <TouchableOpacity onPress={() => navigation.goBack()} className='border border-purple-600 p-4 rounded-lg items-center mb-8'>
        <Text className='text-purple-600 text-lg font-semibold'>Go Back Home</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Communities;
