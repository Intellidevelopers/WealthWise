import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { MaterialIcons } from '@expo/vector-icons';

const services = [
  {
    id: 1,
    title: 'AI Chatbot',
    description: 'AI chatbot is responsible for your questions and answer',
    image: require('../assets/AI.png'),
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600',
    route: 'AIChatbotScreen',
  },
  {
    id: 2,
    title: 'Programming',
    description: 'Talk to a real person for help with your issues',
    image: require('../assets/coding.webp'),
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-600',
    route: 'Playground',
  },
  {
    id: 3,
    title: 'Quize & Knowledge Base',
    description: 'Test your knowledge and learn new things',
    image: require('../assets/brain.png'),
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-600',
    route: 'KnowledgeBaseScreen',
  },
  {
    id: 4,
    title: 'Design Hub',
    description: 'Find quick answers to common questions',
    image: require('../assets/des.png'),
    bgColor: 'bg-pink-100',
    textColor: 'text-pink-600',
    route: 'Canva',
  },
  {
    id: 5,
    title: 'Find Community',
    description: 'Engage with other users and share insights',
    image: require('../assets/R.png'),
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
    route: 'Communities',
  },
  {
    id: 6,
    title: 'Forex Trading',
    description: 'All resources to get you started',
    image: require('../assets/forex.png'),
    bgColor: 'bg-red-100',
    textColor: 'text-red-600',
    route: 'Forex',
  },
];

const ExploreServices = () => {
  const navigation = useNavigation() as any;

  return (
    <View className="flex-1 bg-white pt-14">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 20,
          marginTop: 20,
        }}
      >
        <Text className="text-2xl font-bold mb-10" style={{ fontFamily: 'Bold' }}>
          Explore Our Services
        </Text>

        <View className="flex-row flex-wrap justify-between">
          {services.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => navigation.navigate(item.route as never)}
              activeOpacity={0.9}
              className={`rounded-xl p-4 mb-4 w-[48%] ${item.bgColor}`}
            >
              <Image source={item.image} className="w-20 h-20 mb-2" resizeMode="contain" />
              <Text
                className={`text-base font-semibold ${item.textColor}`}
                style={{ fontFamily: 'SemiBold' }}
              >
                {item.title}
              </Text>
              <Text className="text-sm text-black mt-1">{item.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
              <TouchableOpacity onPress={() => navigation.navigate('CommunityForumScreen')} className="flex-row items-center justify-between bg-gray-100 p-4 rounded-xl mb-3">
              <View className="flex-row items-center space-x-3 gap-2">
                <Image source={require('../assets/avatar.png')} className="w-12 h-12 rounded-full" />
                <View>
                  <Text numberOfLines={1} className="text-md font-bold text-gray-800">Programming Enthusiasts</Text>
                  <Text className="text-sm text-gray-500">You joined this community</Text>
                </View>
              </View>
              <View className=" bg-green-100 px-4 py-2 items-center flex-row gap-1 rounded-full">
                <Text className='text-sm font-semibold text-green-800'>Joined</Text>
                <MaterialIcons name="verified" size={16} color="green" />
              </View>
            </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ExploreServices;
