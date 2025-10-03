import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";

export default function BranchCard({ branch, index, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper}>
      <BlurView intensity={90} tint="light" style={styles.card}>
        <Text style={styles.name}>{branch.name}</Text>
        {branch.tables && (
          <Text style={styles.info}>
            Tables: {branch.tables} | Staff: {branch.staff}
          </Text>
        )}
      </BlurView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 18,
  },
  card: {
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    backgroundColor: "rgba(125, 13, 147, 0.92)", 
    borderWidth: 0,
    borderColor: "rgba(189, 16, 205, 0.1)",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  info: {
    fontSize: 16,
    color: "#fff",
    marginTop: 8,
    opacity: 0.9,
  },
});
