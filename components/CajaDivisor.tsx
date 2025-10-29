import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function CajaDivisor({item}) {
  return (
    <View style = {styles.contenedor}>
      <Text style = {styles.texto}>{item}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedor: {
        width: 70,
        height: 50,
        backgroundColor: "#d32f2f",
        borderRadius: 15,
        margin: 5
    },
    texto: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
        margin: "auto"
    }
})