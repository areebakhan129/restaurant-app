import React, { useRef, useEffect } from "react";
import { Animated, View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

const staticImage = "https://picsum.photos/100/100"; 

export default function AnimatedTable({ item, onDelete }) {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          transform: [{ scale }],
          opacity,
        },
      ]}
    >
      <View style={styles.card}>
        <Image source={{ uri: staticImage }} style={styles.image} />
        <Text style={styles.tableText}>T{item.tableNumber}</Text>
        <Text style={styles.capacity}>{item.capacity} seats</Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.deleteText}>×</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1 / 3,
    margin: 6,
    maxWidth: "30%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    position: "relative",
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginBottom: 8,
  },
  tableText: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#333",
  },
  capacity: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  deleteButton: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "rgba(255,0,0,0.8)",
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});
