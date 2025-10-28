import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { fetchCategories } from '../api/auth.api'; // Adjust the path as needed
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // adjust this path to your types file

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CategoryPage'>;


const numColumns = 2;
const itemWidth = Dimensions.get('window').width / numColumns - 24;

interface Category {
  _id: string;
  title: string;
  description: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

const AllCategories = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderItem = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={[styles.card, { width: itemWidth }]}
          onPress={() =>
  navigation.navigate('CategoryPage', {
    categoryId: item._id,
    categoryTitle: item.title,
  })
}
    >
      <Image source={{ uri: item.image }} style={styles.icon} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtext}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-16">
    <TouchableOpacity className="flex-row items-center mb-6 gap-2" onPress={() => navigation.goBack()} >
      <MaterialIcons name="arrow-back" size={28} color="#111827"/>
      <Text className="text-3xl font-bold">All Categories</Text>
    </TouchableOpacity>
      {/* Search Bar */}
      <View className="flex-row items-center bg-white px-3 h-14 rounded-xl mb-6">
        <TextInput
          placeholder="Search Category"
          placeholderTextColor="#aaa"
          className="flex-1 text-lg"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <Feather name="search" size={20} color="#6b7280" />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#9333ea" />
      ) : (
        <FlatList
          data={filteredCategories}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          numColumns={numColumns}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{ paddingBottom: 16 }}
          ListEmptyComponent={
            <View style={{ marginTop: 40, alignItems: 'center' }}>
              <Text style={{ color: '#6b7280', fontSize: 16 }}>No categories available</Text>
            </View>
          }
        />

      )}
    </View>
  );
};

export default AllCategories;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  icon: {
    width: 65,
    height: 65,
    marginBottom: 12,
    resizeMode: 'contain',
    borderRadius: 12,
  },
  title: {
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 4,
    color: '#111827',
  },
  subtext: {
    color: '#666',
    fontSize: 12,
  },
});
