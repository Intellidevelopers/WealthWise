import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React from 'react';

const products = [
  {
    id: 1,
    name: 'Tomatoes and Carrot Pepper',
    price: '45,999',
    image: require('../assets/products/1.png'),
    tag: 'Best Seller',
  },
  {
    id: 2,
    name: 'Smart LED Monitor 24"',
    price: '45,999',
    image: require('../assets/products/tv.png'),
    tag: 'Limited Offer',
  },
  {
    id: 3,
    name: 'Tomatoes and Carrot Pepper',
    price: '45,999',
    image: require('../assets/products/3.png'),
    tag: 'Best Seller',
  },
  {
    id: 4,
    name: 'Smart LED Monitor 24"',
    price: '45,999',
    image: require('../assets/products/4.png'),
    tag: 'Limited Offer',
  },
  {
    id: 5,
    name: 'Tomatoes and Carrot Pepper',
    price: '45,999',
    image: require('../assets/products/5.png'),
    tag: 'Best Seller',
  },
  {
    id: 6,
    name: 'Smart LED Monitor 24"',
    price: '45,999',
    image: require('../assets/products/6.png'),
    tag: 'Limited Offer',
  },
  {
    id: 7,
    name: 'Tomatoes and Carrot Pepper',
    price: '45,999',
    image: require('../assets/products/7.png'),
    tag: 'Best Seller',
  },
  {
    id: 8,
    name: 'Smart LED Monitor 24"',
    price: '45,999',
    image: require('../assets/products/8.png'),
    tag: 'Limited Offer',
  },
  {
    id: 9,
    name: 'Tomatoes and Carrot Pepper',
    price: '45,999',
    image: require('../assets/products/9.png'),
    tag: 'Best Seller',
  },
  {
    id: 10,
    name: 'Smart LED Monitor 24"',
    price: '45,999',
    image: require('../assets/products/10.png'),
    tag: 'Limited Offer',
  },
  // Duplicate for demo purposes
];

const Products = () => {
  return (
    <ScrollView className="px-4 py-2">
      <Text className="text-green-700 text-3xl font-bold mb-3">Store Front</Text>

      <View className="flex flex-row flex-wrap justify-between">
        {products.map((product) => (
          <View
            key={product.id}
            className="w-[48%] bg-white rounded-lg mb-4 p-2 border border-gray-200"
          >
            <View className="relative">
              <Image
                source={product.image}
                className="w-full h-28 rounded-md"
                resizeMode="cover"
              />
              <View className="absolute top-1 left-1 bg-green-600 px-2 py-1 rounded-full">
                <Text className="text-white text-xs">{product.tag}</Text>
              </View>
              <View className="absolute top-1 right-1 bg-red-600 px-2 py-1 rounded-full">
                <Text className="text-white text-xs">10% OFF</Text>
              </View>
            </View>

            <Text className="mt-2 text-[13px] font-semibold text-gray-800">
              {product.name}
            </Text>

            <Text className="text-2xl text-blsck mt-1" style={{fontFamily: 'SemiBold'}}>₦{product.price}</Text>

            <View className="mt-2 flex flex-row justify-between items-center">
              <TouchableOpacity className="bg-gray-200 px-4 py-2 rounded-full">
                <Text className="text-xs text-gray-700">Add to cart</Text>
              </TouchableOpacity>

              <TouchableOpacity className="bg-purple-600 px-4 py-2 rounded-full">
                <Text className="text-xs text-white">Buy now</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default Products;
