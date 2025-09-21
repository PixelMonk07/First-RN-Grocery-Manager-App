import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const AddOrDeleteItems = ({data, setdata}) => {
  const [itemName, setItemName] = useState("")
  const [stockAmount, setStockAmount] = useState("")
  const [isEdit, setEdit] = useState(false)
  const [editItemId, setEditItemId] = useState(null)

  const addItemHandler = () => {
    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: stockAmount
    }
    setdata([...data, newItem])
    setItemName("")
    setStockAmount("")
    setEdit(false)
  }

  const editItemHandler = (item) => {
    setEdit(true)
    setItemName(item.name)
    setEditItemId(item.id)
  }

  const deleteItemHandler = (id) => {
    setdata(data.filter((item)=> item.id !== id))
  }

  const updateItemHandler = () => {
    setdata(data.map((item) => (
      item.id === editItemId ? {...item, name: itemName, stock: stockAmount} : item
    )))
  }

  return (
    <View style={styles.container}> 
      <TextInput 
        placeholder='Enter an item name...'
        placeholderTextColor="#888888"
        style={styles.input}
        value={itemName}
        onChangeText={(item) => setItemName(item)}
      />
      <TextInput 
        placeholder='Enter stock amount...'
        placeholderTextColor="#888888"
        style={styles.input}
        value={stockAmount}
        onChangeText={(item) => setStockAmount(item)}
      />
      <Pressable style={styles.addButton} onPress={() => isEdit ? updateItemHandler() : addItemHandler()}>
        <Text style={styles.buttonText}>{isEdit ? "EDIT ITEM" : "ADD ITEM"}</Text>
      </Pressable>

      <View style={{marginTop: 10}}>
            <View style={styles.headingContainer}>
              <Text style={styles.headingText}>All Items</Text>
            </View>
            <FlatList 
              data={data}
              keyExtractor={(item) => item.id}
              renderItem={({item}) => (
                <View style={[styles.itemContainer, {backgroundColor: item.stock < 10 ? "#fd9090ff" : "#ccf6adff"}]}>
                  <Text style={styles.itemText}>{item.name}</Text>
                  <View style={{flexDirection: "row", gap: "40"}}>
                    <Text style={styles.itemText}>{item.stock}</Text>
                    <Pressable onPress={() => editItemHandler(item)}>
                      <Text style={styles.itemText}>Edit</Text>
                    </Pressable>
                    <Pressable onPress={() => deleteItemHandler(item.id)}>
                      <Text style={styles.itemText}>Delete</Text>
                    </Pressable>

                  </View>
                </View>
              )}
              contentContainerStyle={{gap: 20}}
            />
          </View>
    </View>
  )
}

export default AddOrDeleteItems

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10
  },
  input: {
    borderWidth: 1,
    borderColor: "green",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7
  },
  addButton: {
    backgroundColor: "#CABFEEFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
  }, 

  headingText: {
    fontWeight: 500,
    fontSize: 16,
    marginVertical: 10,
  }, 
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7
  },
  
  itemText: {
    fontWeight: 400,
    fontSize: 13,
  }
})