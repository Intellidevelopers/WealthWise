import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const InfoScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome To Home</Text>

      <Image
        source={require('../assets/welc.png')}
        resizeMode="contain"
        style={styles.image}
      />

      <Text style={styles.description}>
        Currently the next part of Home Activity & Fragmentation is under
        development. The upcoming Part 2 is coming soon...
      </Text>
    </View>
  );
};

export default InfoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20, // optional horizontal padding
  },
  title: {
    fontSize: 28,
    marginBottom: 24,
    fontFamily: 'Bold', // make sure this matches your loaded font name
    color: '#000000',
    textAlign: 'center',
  },
  image: {
    width: 290,
    height: 100,
    marginBottom: -20,
  },
  description: {
    fontSize: 16,
    color: '#6B7280', // gray-500
    fontFamily: 'Regular',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 50
  },
});
