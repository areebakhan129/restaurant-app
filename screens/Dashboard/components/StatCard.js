import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const StatCard = ({ item, gradient, onPress }) => (
  <TouchableOpacity onPress={onPress} style={{ width: "48%", marginBottom: 15 }}>
    <LinearGradient colors={gradient} style={styles.card}>
      <Text style={styles.value}>{item.value}</Text>
      <Text style={styles.label}>{item.title}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 15 },
  value: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  label: { fontSize: 14, color: "#fff", marginTop: 5 },
});

export default StatCard;
