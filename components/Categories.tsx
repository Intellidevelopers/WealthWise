import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { fetchCategories } from '../api/auth.api'; // Make sure this import path is correct
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // adjust this path to your types file
import { colors } from './colors';

const numColumns = 2;
const itemWidth = Dimensions.get('window').width / numColumns - 24;

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CategoryPage'>;

const Categories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
const navigation = useNavigation<NavigationProp>();


  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        const firstFour = data.slice(0, 4);
        setCategories(firstFour);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={[styles.card, { width: itemWidth }]} 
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
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>Explore Categories</Text>
        <Text style={styles.seeAll} onPress={() => navigation.navigate('AllCategories' as never)}>See All</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color="#6C63FF" />
      ) : (
        <FlatList
          data={categories}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          numColumns={numColumns}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{ paddingBottom: 16 }}
           ListEmptyComponent={
            <View className="mt-12 items-center justify-center">
              <Text className="text-gray-500 text-lg">No Categories available</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default Categories;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'center',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAll: {
    fontSize: 14,
    color: colors.primary,
    fontFamily: 'SemiBold',
  },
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
    fontSize: 14,
    marginBottom: 4,
    fontFamily: 'semiBold',
    fontWeight: '600'
  },
  subtext: {
    color: '#666',
    fontSize: 12,
    fontFamily: 'Regular',
  },
});
