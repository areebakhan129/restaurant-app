import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function RestaurantCard({ restaurant, onPress, onBranches, onMenu }) {
  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.card}>
      <TouchableOpacity onPress={onPress}>
        <Image source={{ uri: restaurant.image }} style={styles.image} />
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.location}>{restaurant.location}</Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onBranches} style={styles.button}>
          <LinearGradient colors={["#6C4AB6", "#9D50BB"]} style={styles.buttonBg}>
            <Text style={styles.buttonText}>Branches</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={onMenu} style={styles.button}>
          <LinearGradient colors={["#333", "#555"]} style={styles.buttonBg}>
            <Text style={styles.buttonText}>Menu</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, padding: 16, marginBottom: 18, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6, elevation: 5 },
  image: { width: "100%", height: 160, borderRadius: 14, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  location: { fontSize: 14, color: "#eee", marginBottom: 12 },
  actions: { flexDirection: "row", justifyContent: "space-between" },
  button: { flex: 1, marginHorizontal: 5, borderRadius: 10, overflow: "hidden" },
  buttonBg: { paddingVertical: 10, alignItems: "center", borderRadius: 10 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
