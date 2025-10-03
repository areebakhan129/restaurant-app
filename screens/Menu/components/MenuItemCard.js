import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";

export default function MenuItemCard({ item, onDelete }) {
  return (
    <BlurView intensity={80} tint="light" style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>PKR {item.price}</Text>
        {item.category && <Text style={styles.category}>{item.category}</Text>}
      </View>
      {onDelete && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      )}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 2,
    marginBottom: 15,
    backgroundColor: "rgba(155, 89, 182, 1) ",
    borderWidth: 0,
    borderColor: "rgba(219, 15, 127, 0.3)",
  },
  name: { fontSize: 18, color: "#fff", fontWeight: "600" },
  price: { fontSize: 16, color: "rgba(255, 255, 255, 0.9)" },
  category: { fontSize: 14, color: "rgba(255, 255, 255, 0.98)" },
  deleteButton: {
    backgroundColor: "rgba(255, 68, 68, 0.4)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  deleteText: { color: "#fff", fontWeight: "bold" },
});
