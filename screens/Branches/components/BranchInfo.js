import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function BranchInfo({ branch, restaurantName }) {
  return (
    <View>
      <Text style={styles.title}>{branch.name}</Text>
      <Text style={styles.subtitle}>Restaurant: {restaurantName}</Text>
      <Text style={styles.info}>Manager: {branch.manager || "Not Assigned"}</Text>
      <Text style={styles.info}>Tables Available: {branch.tables}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: "bold", color: "#333", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 18, color: "#666", marginBottom: 20, textAlign: "center" },
  info: { fontSize: 16, color: "#444", marginBottom: 12 },
});
