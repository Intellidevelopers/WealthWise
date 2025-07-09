import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons, MaterialIcons, FontAwesome, AntDesign } from '@expo/vector-icons';
import { colors } from './colors';
import { useNavigation } from '@react-navigation/native';


const CourseHeader = () => {
    const navigation = useNavigation();
  return (
    <View className="flex-row justify-between pt-6 mb-6 mt-10 p-4 items-center">
        <TouchableOpacity className=' rounded-full p-4 bg-white' onPress={() => navigation.goBack()}>
        <AntDesign name="arrowleft" size={24} color="#333" />
        </TouchableOpacity>
        <Text className='text-xl' style={{fontFamily: 'SemiBold'}}>Course Overview</Text>
        <TouchableOpacity className=' rounded-full p-4 bg-white'>
        <AntDesign name="heart" size={24} color={colors.primary} />
        </TouchableOpacity>
    </View>
  )
}

export default CourseHeader

const styles = StyleSheet.create({})