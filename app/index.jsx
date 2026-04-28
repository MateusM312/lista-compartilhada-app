import { StyleSheet, Text, View, Image, TextInput } from 'react-native'
import React from 'react'
import Icon from '../assets/icon.png'

const Home = () => {
  return (
    <View style={styles.container}>
      <Image style={{width: 100, height: 100, boxShadow: '4px 4px 12px rgba(0, 0, 0, 0.41)', marginVertical: 20}} source={Icon}/>
      <Text style={[styles.title, {color: 'green'}]}>Home</Text>
      <Text style={{marginTop: 10, marginBottom: 30, fontStyle: 'italic'}}>Hello World!</Text>

      <View style={styles.card}>
        <Text style={{color: 'white', padding:15}}>Hello, This is a card!</Text>
      </View>

      <View>
      <TextInput style={[styles.input]} defaultValue="You can type in me"/>
      </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title:{
    fontWeight: 'bold',
    fontSize: 62,
  },
  card:{
    backgroundColor: 'red',
    borderRadius: 12,
    boxShadow: '4px 4px 12px rgba(0, 0, 0, 0.35)',
  },
  input:{
    borderRadius: 12,
    borderColor: 'black',
    borderWidth: 2,
    marginTop: 12,
    color: 'rgba(85, 85, 85, 0.66)',
    paddingBottom: 18,
    paddingTop: 18,
    paddingHorizontal: 63
  }
})