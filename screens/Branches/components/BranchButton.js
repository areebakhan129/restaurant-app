import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function BranchButton({ label, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#A18CD1",
    padding: 14,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
    elevation: 4,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold", letterSpacing: 0.5 },
});
