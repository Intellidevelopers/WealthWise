import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { colors } from './colors';
import { useNavigation } from '@react-navigation/native';

const ShopLabel = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={require('../assets/icons/bag.png')} style={styles.icon} />

        <View style={styles.textContainer}>
          <Text style={styles.title}>WealthWise Shop</Text>
          <Text style={styles.description}>You can now explore our shop.</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Store' as never)}>
          <Text style={styles.buttonText}>Shop</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ShopLabel;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.info, // Tailwind green-100
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  icon: {
    width: 48,
    height: 48,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: 'white', // Tailwind green-800
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    color: '#eee',
    fontSize: 14,
    marginTop: 2,
  },
  button: {
    backgroundColor: '#05B9D5', // Tailwind green-500
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
