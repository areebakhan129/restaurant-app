import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { BlurView } from "expo-blur";

export default function BranchCard({ branch, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ marginBottom: 12 }}>
      <BlurView intensity={80} tint="light" style={styles.card}>
        <Text style={styles.name}>{branch.name}</Text>
        <Text style={styles.info}>Manager: {branch.manager}</Text>
        <Text style={styles.info}>Tables: {branch.tables}</Text>
      </BlurView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 20,
    backgroundColor: "rgba(155, 89, 182, 1)",
    borderWidth: 0,
    borderColor: "rgba(223, 14, 230, 0.3)",
  },
  name: { fontSize: 16, fontWeight: "bold", color: "#fff", marginBottom: 4 },
  info: { color: "#fff", fontSize: 14 },
});
