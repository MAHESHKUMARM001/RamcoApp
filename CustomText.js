import { View, Text,StyleSheet } from 'react-native'
import React from 'react'

export default function CustomText({title,value,titleStyle,valueStyle}) {
  return (
    <View>
      <Text style ={[styles.tileText,titleStyle]}>{title}</Text>
      <Text style={[styles.tileText,valueStyle]}>{value}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    tileText:{
        fontSize: 20,
        fontWeight: 'bold',
        color:'black'
    },
    textValue:{
        fontSize: 16,
        color:'black'
    }
    })