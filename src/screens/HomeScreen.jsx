import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AllItems from "./AllItems"
import AddOrDeleteItems from "./AddOrDeleteItems"
import LowItems from "./LowItems"




const HomeScreen = () => {
  const [view, setView] = useState(0)
  const [data, setData] = useState( [
  {id: 1, name: "Wheat", stock: 5, unit: "kg"},
  {id: 2, name: "Rice", stock: 15, unit: "kg"},
  {id: 3, name: "Basmati Rice", stock: 25, unit: "kg"},
  {id: 4, name: "Pulse", stock: 50, unit: "kg"},
  {id: 5, name: "Corn", stock: 19, unit: "kg"},
])
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, view === 0 ? {backgroundColor: "green"} : null]} onPress={() => setView(0)}>
          <Text style={[styles.buttonText, view === 0 ? {color: "white"} : null]}>All Items</Text>
        </Pressable>
        <Pressable style={[styles.button, view === 1 ? {backgroundColor: "green"} : null]} onPress={() => setView(1)}>
          <Text style={[styles.buttonText, view === 1 ? {color: "white"} : null]}>Low Stock</Text>
        </Pressable>
        <Pressable style={[styles.button, view === 2 ? {backgroundColor: "green"} : null]} onPress={() => setView(2)}>
          <Text style={[styles.buttonText, view === 2 ? {color: "white"} : null]}>Add / Delete Items</Text>
        </Pressable>
      </View>
      {view === 0 && <AllItems data={data}/>}
      {view === 1 && <AllItems data={data.filter((item) => item.stock < 10)}/>}
      {view === 2 && <AddOrDeleteItems data={data} setdata={setData}/>}
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
    padding: "4%"
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333"
  }, 

  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 10,
  }, 

  button: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "green",
  },

  buttonText: {
    color: "green",
    fontWeight: "400",
    fontSize: 12,
  }
})