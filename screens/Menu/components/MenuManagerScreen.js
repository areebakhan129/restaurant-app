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
import { useRoute } from "@react-navigation/native";

import useMenuItems from "./useMenuItems";
import MenuItemCard from "./MenuItemCard";

export default function MenuManagerScreen() {
  const route = useRoute();
  const { restaurantName } = route.params || {};

  const { menuItems, addItem } = useMenuItems([
    { id: "1", name: "Burger", price: "12.99", category: "Main Course" },
    { id: "2", name: "Pizza", price: "15.99", category: "Main Course" },
    { id: "3", name: "French Fries", price: "5.99", category: "Side Dish" },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleAdd = () => {
    addItem({ name, price, category });
    setName("");
    setPrice("");
    setCategory("");
  };

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <BlurView intensity={90} tint="light" style={styles.glassCard}>
        <Text style={styles.title}>
          Menu Manager - {restaurantName || "Restaurant"}
        </Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Item Name"
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Price"
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Category"
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={category}
            onChangeText={setCategory}
          />
          <TouchableOpacity style={styles.button} onPress={handleAdd}>
            <Text style={styles.buttonText}>Add Menu Item</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Current Menu Items</Text>
        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MenuItemCard item={item} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </BlurView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1, justifyContent: "center", alignItems: "center" },
  glassCard: {
    flex: 1,
    width: "90%",
    marginTop: 40,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "rgba(108, 74, 182, 0.25)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  form: { marginBottom: 20 },
  input: {
    backgroundColor: "rgba(137, 10, 162, 0.57)",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  button: {
    backgroundColor: "rgba(137, 10, 162, 0.57)",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 12,
    marginTop: 10,
  },
});
