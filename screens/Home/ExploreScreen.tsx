import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import HeaderComponent from '../../components/HeaderComponent'
import ExploreServices from '../../components/ExploreServices'

const ExploreScreen = () => {
  return (
    <View className='flex-1 bg-gray-100'>
      <ExploreServices/>
    </View>
  )
}

export default ExploreScreen

const styles = StyleSheet.create({})