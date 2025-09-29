// components/SearchBar.tsx
import React from 'react';
import { View, TextInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const SearchBar = () => {
  return (
    <View className="flex-row items-center px-4 mt-2">
      {/* Search input */}
      <View className="flex-row items-center flex-1 bg-white rounded-2xl px-4 py-1">
        <Ionicons name="search-outline" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Search now..."
          className="ml-2 flex-1 text-base text-gray-800"
          placeholderTextColor="#9ca3af"
        />
      </View>
    </View>
  );
};

export default SearchBar;
