import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ShopHeader from '../components/ShopHeader'
import Products from '../components/Products'

const StoreFront = () => {
  return (
    <View className='flex-1 bg-gray-50'>
      <ShopHeader/>
      <Products/>
    </View>
  )
}

export default StoreFront

const styles = StyleSheet.create({})