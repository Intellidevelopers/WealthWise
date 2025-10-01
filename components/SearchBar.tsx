import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

interface SearchBarProps {
  onSearch?: (text: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const navigation = useNavigation();

  const handleChange = (text: string) => {
    setQuery(text);

    // ⏱️ Clear previous timer
    if (debounceRef.current) clearTimeout(debounceRef.current);

    // ⏱️ Start new debounce timer (500ms)
    debounceRef.current = setTimeout(() => {
      onSearch?.(text);
    }, 200);
  };

  // 🔄 cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <View className="flex-row items-center px-4 mt-2">
      <View className="flex-row items-center flex-1 bg-white rounded-2xl px-4 py-1">
        <Ionicons name="search-outline" size={20} color="#9ca3af" />
        <TextInput
          value={query}
          onChangeText={handleChange}
          placeholder="Search now..."
          className="ml-2 flex-1 text-base text-gray-800"
          placeholderTextColor="#9ca3af"
        />
      </View>

       {/* Filter button with a left margin */}
      <TouchableOpacity className="ml-3 p-4 bg-purple-600 rounded-2xl" onPress={() => navigation.navigate('Filter' as never)}>
        <Ionicons name="options-outline" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
