// components/SearchBar.tsx
import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const SearchBar = () => {
  return (
    <View className="flex-row items-center px-4 mt-4">
      {/* Search input wraps flex-1 so it expands */}
      <View className="flex-row items-center flex-1 bg-white rounded-2xl px-4 py-3">
        <Ionicons name="search-outline" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Search now..."
          className="flex-1 ml-2 h-8 text-gray-700"
          style={{ fontFamily: 'Regular' }}
        />
      </View>

      {/* Filter button with a left margin */}
      <TouchableOpacity className="ml-3 p-4 bg-purple-600 rounded-2xl">
        <Ionicons name="options-outline" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
