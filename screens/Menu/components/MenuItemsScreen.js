import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

import useMenuItems from "./useMenuItems";
import MenuItemCard from "./MenuItemCard";

export default function MenuItemsScreen() {
  const { menuItems, addItem, deleteItem } = useMenuItems([
    { id: "1", name: "Chicken Biryani", price: "250" },
    { id: "2", name: "Beef Burger", price: "300" },
    { id: "3", name: "Chocolate Cake", price: "150" },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    addItem({ name, price });
    setName("");
    setPrice("");
  };

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <BlurView intensity={90} tint="light" style={styles.glassCard}>
        <Text style={styles.header}>Menu Items</Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Item Name"
            placeholderTextColor="rgba(255,255,255,0.8)"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Price"
            placeholderTextColor="rgba(255,255,255,0.8)"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
            <Text style={styles.addText}>Add Item</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuItemCard item={item} onDelete={deleteItem} />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </BlurView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1, justifyContent: "center", alignItems: "center" },
  glassCard: {
    width: "90%",
    flex: 1,
    marginTop: 40,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "rgba(153, 9, 220, 0.25)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  form: { marginBottom: 20 },
  input: {
    backgroundColor: "rgba(137, 10, 162, 0.57)",
    color: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  addButton: {
    backgroundColor: "rgba(137, 10, 162, 0.57)",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  addText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
