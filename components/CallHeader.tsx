import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons, MaterialIcons, FontAwesome, AntDesign } from '@expo/vector-icons';
import { colors } from './colors';
import { useNavigation } from '@react-navigation/native';


const CallHeader = () => {
    const navigation = useNavigation();
  return (
    <View className="flex-row justify-between pt-6 mb-6 mt-10 p-4 items-center">
        <TouchableOpacity className=' rounded-full p-4 bg-white' onPress={() => navigation.goBack()}>
        <AntDesign name="left" size={24} color="#333" />
        </TouchableOpacity>
        <Text className='text-2xl text-white' style={{fontFamily: 'SemiBold'}}>Outgoing Call</Text>
        <View className='px-6'/>
    </View>
  )
}

export default CallHeader

const styles = StyleSheet.create({})